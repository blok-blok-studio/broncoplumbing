-- Separate marketing consent from service consent, and record which
-- disclosure the customer actually agreed to.
--
-- Additive and idempotent. Existing rows default to false, which is the
-- correct TCPA posture: nobody who submitted before this existed agreed to
-- marketing, so nobody becomes marketable by running this.
ALTER TABLE "Contact"
  ADD COLUMN IF NOT EXISTS "smsMarketingConsent" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "Contact"
  ADD COLUMN IF NOT EXISTS "consentVersion" TEXT;
