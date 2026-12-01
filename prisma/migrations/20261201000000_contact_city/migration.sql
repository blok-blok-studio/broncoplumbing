-- City the job is in, asked as its own question on both quote forms.
-- Additive and idempotent. Nullable: existing rows have no city, and the API still accepts a
-- submission without one from a page cached before this shipped.
ALTER TABLE "Contact" ADD COLUMN IF NOT EXISTS "city" TEXT;
