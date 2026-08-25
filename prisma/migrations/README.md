# Migrations

The schema is under Prisma Migrate. History lives in this directory and
`0_init` is the baseline taken from the database as it stood on 2026-08-26.

## Why this is not in the build

`prisma migrate deploy` was wired into `npm run build` and had to be taken
back out. Prisma's migration engine cannot reliably reach `db.prisma.io:5432`
from a Vercel build container: it succeeded twice and then failed with P1001,
which turns an unrelated deploy into a failed deploy. The `pg` driver the app
itself uses is not affected, so the running site is fine either way.

## Shipping a schema change

1. Edit `prisma/schema.prisma`.
2. `npx prisma migrate dev --name <what-changed>` against a scratch database,
   or write the migration by hand, to produce the SQL.
3. Apply it to production **before** deploying the code that needs it:

   ```
   DATABASE_URL="<production url>" npm run db:migrate
   npm run db:status     # should report the schema up to date
   ```

4. Then deploy.

Applying the migration first means the database is always at or ahead of the
code. The reverse order is what silently loses writes.

## The safety net

`src/app/api/contact/route.ts` retries a contact insert without `smsConsent`
if Postgres rejects the column (P2022/42703), so a schema lag degrades instead
of dropping the lead. It is a backstop for the window described above, not a
substitute for running the migration.
