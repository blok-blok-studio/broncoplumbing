import { Resend } from "resend";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { SEQUENCE } from "@/lib/emails";
import { buildUnsubscribeUrl } from "@/lib/unsubscribe";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

// ─────────── CONSTANTS ───────────
// Hard caps to prevent DoS / DB bloat. Tune if needed.
const MAX_BODY_BYTES = 4096; // 4 KB is plenty for name+email
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254; // RFC 5321

// Rate limiting: 5 submissions per IP per 10 minutes.
// In-memory store (resets on cold start). For multi-region scale, swap for
// Upstash Redis, but this is enough for Bronco's traffic profile.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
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

// Periodic cleanup so the Map doesn't grow unbounded
function cleanupRateLimit() {
  const now = Date.now();
  for (const [ip, entry] of rateLimitStore.entries()) {
    if (entry.resetAt < now) rateLimitStore.delete(ip);
  }
}

// ─────────── VALIDATION ───────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeString(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[\x00-\x1F\x7F]/g, "")
    // Neutralize any HTML-like syntax stored in DB (defense-in-depth; React
    // escapes on render, but the DB and outbound emails get extra safety).
    .replace(/[<>]/g, "");
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

// ─────────── HANDLER ───────────
export async function POST(request: Request) {
  try {
    // 1. Origin check — reject cross-site form submissions.
    const origin = request.headers.get("origin");
    const allowedOrigins = [
      "https://broncoplumbingdfw.com",
      "https://www.broncoplumbingdfw.com",
      "https://broncoplumbing.vercel.app",
      "http://localhost:3000",
    ];
    if (!origin || !allowedOrigins.includes(origin)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 2. Rate limit per IP
    const ip = getClientIp(request);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter ?? 600) },
        }
      );
    }
    if (rateLimitStore.size > 1000) cleanupRateLimit();

    // 3. Reject oversized bodies
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }

    // 4. Parse body defensively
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

    // 5. Sanitize & validate each field
    const name = sanitizeString(raw.name, MAX_NAME_LENGTH);
    const email = sanitizeString(raw.email, MAX_EMAIL_LENGTH).toLowerCase();

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }

    // 6. Persist (optional — if DATABASE_URL isn't set we still treat the
    // signup as a success, log it, and skip the welcome email. Lets the
    // form work in demo / preview before backend wiring is finished.)
    //
    // upsert so a repeat signup never errors on the unique email and a
    // previously-unsubscribed person is re-activated. We don't touch
    // sequenceStep on update — that preserves where an existing subscriber
    // is in the drip so they don't get the welcome email again.
    let subscriber: { id: string; sequenceStep: number } | null = null;
    if (process.env.DATABASE_URL) {
      try {
        subscriber = await prisma.subscriber.upsert({
          where: { email },
          update: { name, unsubscribed: false },
          create: { email, name, sequenceStep: 0 },
        });
      } catch (dbError) {
        console.warn("[SUBSCRIBE_DB_FAIL] Falling back to log-only mode:", dbError);
      }
    }

    if (!subscriber) {
      console.warn(`[SUBSCRIBE_PENDING_PERSIST] DB not available. Captured signup: ${name} <${email}>`);
      return NextResponse.json({ success: true, preview: true });
    }

    // 7. Fire the welcome email (sequence step 1) on first signup.
    // Only when sequenceStep is still 0 — guards against re-sending to people
    // already in the drip. The cron job (steps 2-5) keys off sequenceStep,
    // so advancing to 1 here is what actually lets the rest of the sequence run.
    if (subscriber.sequenceStep === 0) {
      const resend = getResend();
      if (!resend) {
        // No Resend key configured — the signup is saved, but we can't send.
        // Leave sequenceStep at 0 so the welcome goes out once email is wired up.
        console.warn(`[SUBSCRIBE_EMAIL_SKIP] Resend not configured — saved ${name} <${email}>, welcome email pending.`);
        return NextResponse.json({ success: true, preview: true });
      }

      const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
      const replyToEmail = process.env.RESEND_REPLY_TO || "Coltrstaley@gmail.com";
      const firstName = name.split(" ")[0];
      const welcome = SEQUENCE[0]; // step 1
      const unsubscribeUrl = buildUnsubscribeUrl(email);
      const { html, text } = welcome.template(firstName, unsubscribeUrl);

      try {
        await resend.emails.send({
          from: `Bronco Plumbing <${fromEmail}>`,
          replyTo: replyToEmail,
          to: email,
          subject: welcome.subject,
          html,
          text,
          headers: {
            "List-Unsubscribe": `<${unsubscribeUrl}>, <mailto:${replyToEmail}?subject=unsubscribe>`,
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
          },
        });

        await prisma.subscriber.update({
          where: { id: subscriber.id },
          data: { sequenceStep: 1, lastEmailAt: new Date() },
        });
      } catch (emailErr) {
        // Don't fail the signup — they're saved in the DB. The welcome stays
        // pending at step 0 and can be retried.
        console.error(`[SUBSCRIBE_EMAIL_FAIL] Saved ${email} but welcome email failed:`, emailErr);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    // Log server-side only — don't leak details to client
    console.error("Subscribe error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
