/**
 * SMS consent disclosures.
 *
 * TCPA draws a hard line between two kinds of text:
 *
 *   Service messages are about a job the customer asked for. Appointment
 *   confirmations, arrival notices, the quote and the invoice.
 *
 *   Marketing messages sell something. Offers, seasonal reminders, promotions.
 *   These need prior express written consent: a separate affirmative act, a
 *   clear statement of what they are agreeing to, and it can never be a
 *   condition of getting service.
 *
 * They are captured separately and stored separately. One is never inferred
 * from the other, and an existing customer relationship does not substitute
 * for marketing consent.
 *
 * The version string is stored with each submission. Defending a TCPA claim
 * means showing what a person agreed to, not just that they agreed, so the
 * wording has to be recoverable after this page changes. Bump the version
 * whenever the text below changes.
 */

export const CONSENT_VERSION = "2026-08-26";

export const SERVICE_SMS_CONSENT = {
  label: "Yes, text me updates about my service request.",
  detail:
    "Bronco Plumbing will send appointment confirmations, technician arrival notices, and links to your quote and invoice.",
} as const;

export const MARKETING_SMS_CONSENT = {
  label: "Yes, text me occasional offers and seasonal reminders.",
  detail:
    "Separate from service updates. Maintenance reminders before a freeze, seasonal offers, and occasional promotions from Bronco Plumbing.",
} as const;

/** Required on every consent block: frequency, rates, HELP and STOP. */
export const SMS_TERMS_LINE =
  "Message frequency varies. Message and data rates may apply. Reply HELP for help or STOP to cancel at any time.";

/** TCPA: consent to marketing can never be a condition of getting service. */
export const NOT_A_CONDITION_LINE =
  "Consent is not required to book service or to get a quote.";
