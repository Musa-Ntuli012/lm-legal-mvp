# Supabase as the database

The application already speaks plain PostgreSQL through the `pg` driver, and every schema change lives in numbered SQL files under `migrations/`. Moving the database from Neon to Supabase Postgres therefore changes configuration, not code. This document covers what to create, which connection string to use, and the two things that are specific to Supabase.

## 1. What to create

1. Create a Supabase project in the region closest to where the API container will run. Region matters twice: around 5 to 20 ms per query, and the container and the database should not sit on different continents.
2. Save the database password the project sets. It is shown once.
3. Note the project reference, the short code in the dashboard URL. It appears in both connection strings.
4. Decide now whether the private file buckets live in this same project. Putting the database and storage together means one vendor, one set of credentials, and one bill to watch.

## 2. Which connection string

Supabase offers three ways in. Only one is right for this application.

| Route | Form | Use it for |
| --- | --- | --- |
| Direct connection | `postgresql://postgres:PASSWORD@db.PROJECTREF.supabase.co:5432/postgres?sslmode=verify-full` | The API container and the migration run. This is the default choice. |
| Session pooler | `postgresql://postgres.PROJECTREF:PASSWORD@REGION.pooler.supabase.com:5432/postgres` | Many short lived clients, for example serverless functions. |
| Transaction pooler, port 6543 | Same host, port 6543 | Not for this app. Prepared statements and session state do not survive. |

For a single container running Express, use the direct connection with `PG_POOL_MAX=2`. The pooler adds a hop you do not need, and the direct route keeps TLS verification simple.

Always include `sslmode=verify-full`. The production preflight now rejects the URL outright when that parameter is missing, and the reason is concrete: `pg` parses the connection string and, with no `sslmode`, sets `ssl` to `false`, so the connection would run in plaintext and the database password would cross the network unencrypted. With `sslmode=verify-full` the TLS options verify the certificate. The preflight also rejects `DATABASE_SSL=disable` and `DATABASE_SSL=require`, because the second turns certificate verification off, and it rejects a `SUPABASE_URL` that points at a different project from `DATABASE_URL`.

## 3. Which role to connect as

Every table in this schema has row level security enabled, and there are no policies anywhere. That combination is deliberate: it means the Supabase Data API cannot read a single row with the publishable key, which is good. It also means the application must connect as the role that owns the tables, because table owners are exempt from row level security.

Connect as `postgres`, the owner Supabase creates for you, using a strong password. Do not create a separate application role unless you also add explicit policies for every table, because a new role would be denied everything.

If you want the extra isolation later, the correct sequence is: create the role, grant it the schema and table privileges, then write policies that express the same access rules the API already enforces. That is a separate piece of work and should not be attempted on the same day as the first deploy.

Optionally disable the Data API for this project in the dashboard. Nothing in the application uses it, and turning it off removes an entire surface.

## 4. Extensions

The audit chain uses `digest()` from `pgcrypto` to hash each event. The first migration runs `CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public`, which is safe on Supabase whether or not the extension already exists. If Supabase refuses to create it in `public`, enable `pgcrypto` from Database then Extensions in the dashboard, because the audit functions search the `extensions` schema as well.

`gen_random_uuid()` needs nothing extra, it is built into PostgreSQL 13 and later.

## 5. Applying the schema

From a trusted machine, with the direct connection string:

```
DATABASE_URL="postgresql://postgres:PASSWORD@db.PROJECTREF.supabase.co:5432/postgres?sslmode=verify-full" \
  npm run db:migrate
```

Or run the `Production database migrations` workflow and type `APPLY`. That workflow refuses any host outside the approved providers, never prints the URL, and finishes by running the database doctor.

Then check the result:

```
DATABASE_URL="..." npm run db:doctor
```

The doctor prints the host, the database, the TLS mode, the server version, the role, the number of tables with row level security, whether that role bypasses it, and whether the audit chain verifies. It prints no credentials. A red result here means do not deploy.

## 6. Free plan limits that actually matter

| Limit | Free | Consequence for this app |
| --- | --- | --- |
| Database size | 500 MB | Ample for a first cohort. Audit events and submissions are small text rows. Watch it once payments and several cohorts accumulate. |
| Disk | 2 GB | The database goes read only when disk is about 95 percent full, which would stop writes without warning. |
| Inactivity | Project pauses after 7 days with no activity | The API would start failing every query. Either keep a small liveness request running, or use the paid plan. |
| Projects | 2 | Shared across your organisations. |
| Backups | None automated on free | Take your own `pg_dump` on a schedule if the data matters. |

The paid plan starts at 25 US dollars a month, removes the pause, and adds daily backups.

## 7. Keeping the project awake

The simplest keep alive is a scheduled request to the API health route, or a one line scheduled HTTP call to any table through the Data API. Whichever you choose, make it part of the deployment, not a manual habit, because the failure mode is silent until a user hits it.

## 8. Storage in the same project

Private payment proofs, rubrics and matter documents use Supabase Storage with the service role key, in the same project as the database. One project means one credential set, one bill and one inactivity clock. Bucket setup, limits and the round trip check are in `docs/storage-supabase.md`.

## 9. Verification

1. `npm run db:doctor` passes against the production database.
2. Migrations are applied, and `SELECT count(*) FROM migrations` style checks match the 17 numbered files.
3. Sign in, submit a matter, mark it, release feedback, and download the returned rubric against this database, not a local one.
4. The audit chain verifies after those actions.
5. A backup exists that you have restored once, even if that means restoring into a throwaway project.
6. You know what happens when the project pauses, and you have either removed that risk or accepted it in writing.

Nothing in this document has been executed against a real Supabase project. No connection, migration, restore, or pause behaviour has been verified here.
