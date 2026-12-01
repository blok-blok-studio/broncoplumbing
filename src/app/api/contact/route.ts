import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contactConfirmationEmail } from "@/lib/emails";
import { prisma } from "@/lib/prisma";

// ─────────── CONSTANTS ───────────
const MAX_BODY_BYTES = 8192;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 32;
const MAX_CATEGORY_LENGTH = 140;
const MAX_ADDRESS_LENGTH = 200;
// Matches the cap Bronco Ops applies to customer.city.
const MAX_CITY_LENGTH = 60;
const MAX_TIMING_LENGTH = 64;
const MAX_MESSAGE_LENGTH = 1000;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 3;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || entry.resetAt < now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
  }

  entry.count += 1;
  return { allowed: true };
}

function cleanupRateLimit() {
  const now = Date.now();
  for (const [ip, entry] of rateLimitStore.entries()) {
    if (entry.resetAt < now) rateLimitStore.delete(ip);
  }
}

type ClickIds = { gclid?: string; gbraid?: string; wbraid?: string };

/** Only one Google click id is kept, gclid first. Junk is dropped. */
function readClickIds(raw: Record<string, unknown>): ClickIds {
  for (const k of ["gclid", "gbraid", "wbraid"] as const) {
    const v = typeof raw[k] === "string" ? (raw[k] as string).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 200) : "";
    if (v.length >= 10) return { [k]: v };
  }
  return {};
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeString(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[\x00-\x1F\x7F]/g, "")
    .replace(/[<>]/g, "");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

/**
 * True when Postgres rejected the write because a column in the Prisma schema
 * does not exist yet. Prisma surfaces this as P2022, and as a raw 42703 when
 * the failure happens below the query engine.
 */
function isUnknownColumnError(err: unknown): boolean {
  const e = err as { code?: string; meta?: { column?: string } } | null;
  return e?.code === "P2022" || e?.code === "42703";
}


/**
 * Hands the lead to Bronco Ops so it lands in the New column on Colton's
 * board, not just in an inbox. Ops runs its own database and cannot see this
 * one, so the SMS consent captured on this form travels with the lead: Ops
 * texts the customer only when smsConsent is true, and works the lead by
 * phone otherwise.
 *
 * Deliberately best-effort. Ops being down, slow, or misconfigured must never
 * cost a lead, which is already saved here and emailed to Colton by the time
 * this runs. Failures are logged and swallowed.
 *
 * Ops requires a phone number (it dedupes customers on it), so a submission
 * without one is skipped rather than sent and silently dropped.
 */
async function pushLeadToOps(lead: {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  category: string;
  message: string;
  timing: string;
  smsConsent: boolean;
  clickIds: ClickIds;
}): Promise<void> {
  const base = process.env.BRONCO_OPS_URL;
  if (!base) return;
  if (!lead.phone || lead.phone.replace(/\D/g, "").length < 7) {
    console.warn("[OPS_PUSH_SKIP] No usable phone number, lead stays in email and the database only.");
    return;
  }

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/api/actions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "createBookingJob",
        args: {
          form: {
            name: lead.name,
            phone: lead.phone,
            email: lead.email,
            address: lead.address,
            city: lead.city,
            service: lead.category,
            desc: lead.message,
            window: lead.timing,
            // A Google Ads click id means the visitor came from a paid Search
            // ad. Ops reports the job back to the campaign once it is booked.
            source: Object.keys(lead.clickIds).length ? "Google Search" : "Website",
            ...lead.clickIds,
            smsConsent: lead.smsConsent,
            // Email marketing is a separate permission this form does not ask
            // for, so Ops must never infer it from a service enquiry.
            emailConsent: false,
          },
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[OPS_PUSH_FAILED] Bronco Ops returned ${res.status}. Lead is saved here but is not on the board.`);
    }
  } catch (err) {
    console.error("[OPS_PUSH_ERROR] Could not reach Bronco Ops. Lead is saved here but is not on the board.", err);
  }
}

export async function POST(request: Request) {
  try {
    // 1. Origin check
    const origin = request.headers.get("origin");
    const allowedOrigins = [
      "https://broncoplumbingdfw.com",
      "https://www.broncoplumbingdfw.com",
      "https://broncoplumbing.vercel.app",
    ];
    // Vercel preview deployments get a generated hostname per branch, so the
    // form would 403 on every preview without this. Production stays limited
    // to the list above.
    if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
      allowedOrigins.push(`https://${process.env.VERCEL_URL}`);
    }
    const isAllowed =
      !!origin &&
      (allowedOrigins.includes(origin) ||
        // Local dev runs on whatever port is free.
        (process.env.NODE_ENV !== "production" && /^http:\/\/localhost:\d+$/.test(origin)));
    if (!isAllowed) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 2. Rate limit
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Try again later." },
        { status: 429, headers: { "Retry-After": String(limit.retryAfter ?? 600) } }
      );
    }
    if (rateLimitStore.size > 1000) cleanupRateLimit();

    // 3. Reject oversized bodies
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }

    // 4. Parse body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const raw = body as Record<string, unknown>;

    // 5. Sanitize & validate
    const name = sanitizeString(raw.name, MAX_NAME_LENGTH);
    const email = sanitizeString(raw.email, MAX_EMAIL_LENGTH).toLowerCase();
    const phone = sanitizeString(raw.phone, MAX_PHONE_LENGTH);
    const category = sanitizeString(raw.category, MAX_CATEGORY_LENGTH);
    const address = sanitizeString(raw.address, MAX_ADDRESS_LENGTH);
    // Optional at the API so a page cached before the city question shipped
    // can still submit. Both forms require it in the UI.
    const city = sanitizeString(raw.city, MAX_CITY_LENGTH);
    const timing = sanitizeString(raw.timing, MAX_TIMING_LENGTH);
    const message = sanitizeString(raw.message, MAX_MESSAGE_LENGTH);
    // Consent records. Only an explicit true counts as opt-in: a missing or
    // truthy-ish value must never be read as consent.
    //
    // These are two separate permissions under TCPA and are stored separately.
    // smsConsent covers service messages about the job. smsMarketingConsent
    // covers promotional outreach and needs its own affirmative act. Marketing
    // is never inferred from service consent, and no existing customer
    // relationship substitutes for it.
    const smsConsent = raw.smsConsent === true;
    const smsMarketingConsent = raw.smsMarketingConsent === true;
    // Which disclosure wording they saw. A TCPA defense rests on showing what
    // was agreed to, and the page wording changes over time.
    const consentVersion =
      typeof raw.consentVersion === "string" ? raw.consentVersion.slice(0, 32) : null;

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }
    if (!category) {
      return NextResponse.json({ error: "Pick a service category" }, { status: 400 });
    }
    if (!message || message.length < 5) {
      return NextResponse.json({ error: "Tell us a bit about the job" }, { status: 400 });
    }

    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
    const replyToEmail = process.env.RESEND_REPLY_TO || "Coltrstaley@gmail.com";
    const firstName = name.split(" ")[0];

    // Persist to DB regardless of email config so leads are never lost
    const contactData = {
      name,
      email,
      phone: phone || null,
      category,
      address: address || null,
      timing: timing || null,
      message,
      ip,
    };
    try {
      await prisma.contact.create({
        data: { ...contactData, city: city || null, smsConsent, smsMarketingConsent, consentVersion },
      });
    } catch (dbErr) {
      // The schema can be ahead of the database: this app has no migration
      // step in its build, so a deploy that adds a column lands before the
      // column does. Without this retry every lead in that window is written
      // nowhere while the caller still sees a success. Consent is recorded in
      // the log line so it is not lost either, and the city is folded into
      // the address so the row still says where the job is.
      if (isUnknownColumnError(dbErr)) {
        console.error(
          `[CONTACT_DB_SCHEMA_LAG] A column is missing from the database. ` +
            `Saved without it. city=${city} service=${smsConsent} marketing=${smsMarketingConsent} ` +
            `version=${consentVersion}. Run the pending migration in prisma/migrations.`,
        );
        const addressWithCity = [address, city].filter(Boolean).join(", ") || null;
        try {
          await prisma.contact.create({ data: { ...contactData, address: addressWithCity } });
        } catch (retryErr) {
          console.error("[CONTACT_DB_ERROR]", retryErr);
        }
      } else {
        console.error("[CONTACT_DB_ERROR]", dbErr);
      }
    }

    const resend = getResend();
    if (!resend) {
      console.warn(`[CONTACT_EMAIL_SKIP] Resend not configured. Submission saved to DB. Name: ${name}, Email: ${email}`);
      return NextResponse.json({ success: true, preview: true });
    }

    // 6. Send confirmation to the person who submitted the form
    const { html, text } = contactConfirmationEmail(firstName);

    await resend.emails.send({
      from: `Bronco Plumbing <${fromEmail}>`,
      replyTo: replyToEmail,
      to: email,
      subject: "We received your request | Bronco Plumbing",
      html,
      text,
    });

    // 7. Notify Colton, structured for fast triage on his phone
    const subjectCategory = category.length > 50 ? category.slice(0, 47) + "..." : category;
    const adminText = [
      `New quote request from ${name}`,
      ``,
      `CONTACT`,
      `  Name: ${name}`,
      `  Email: ${email}`,
      `  Phone: ${phone || "(not provided)"}`,
      `  Service texts: ${smsConsent && phone ? "YES, opted in on the web form" : "NO, do not text. Call only"}`,
      `  Marketing texts: ${smsMarketingConsent && phone ? "YES, opted in separately" : "NO, service messages only"}`,
      ``,
      `JOB`,
      `  Category: ${category}`,
      `  Timing: ${timing || "No preference"}`,
      `  City: ${city || "(not provided)"}`,
      `  Address: ${address || "(not provided)"}`,
      ``,
      `DESCRIPTION`,
      `  ${message}`,
      ``,
      `Reply to this email to respond directly to ${firstName}.`,
    ].join("\n");

    await resend.emails.send({
      from: `Bronco Plumbing Site <${fromEmail}>`,
      replyTo: email,
      to: replyToEmail,
      subject: `New quote request: ${subjectCategory} from ${name}`,
      text: adminText,
    });

    // Board handoff last: the lead is already durable in the database and in
    // Colton's inbox, so nothing here can lose it.
    await pushLeadToOps({
      name,
      phone,
      email,
      address,
      city,
      category,
      message,
      timing,
      smsConsent,
      clickIds: readClickIds(raw),
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
