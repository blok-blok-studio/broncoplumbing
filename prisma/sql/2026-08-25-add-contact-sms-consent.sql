-- Adds the smsConsent column introduced in feature/persist-sms-consent.
-- Additive and idempotent: no data is read, rewritten, or dropped.
-- Existing rows default to false, which is the correct TCPA posture , 
-- consent was never captured for them.
ALTER TABLE "Contact"
  ADD COLUMN IF NOT EXISTS "smsConsent" BOOLEAN NOT NULL DEFAULT false;
