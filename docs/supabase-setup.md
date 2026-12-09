# Setup Supabase

Phase 3 uses Supabase Auth with cookie-based sessions, PostgreSQL migrations, RLS, and private Storage buckets. The application only uses the project URL and publishable key. It does not use a service-role or secret key.

## Local development

1. Install and start Docker Desktop.
2. From the project root, start Supabase:

   ```powershell
   npx supabase start
   ```

3. Apply the migrations and seed data to the **local** database:

   ```powershell
   npx supabase db reset
   ```

   This rebuilds the local Supabase database from `supabase/migrations` and `supabase/seed.sql`.

4. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` using the API URL and publishable key printed by `supabase start`.
5. Open the local Supabase Studio at `http://127.0.0.1:55423` and create an Auth user. Public sign-up is disabled.
   With email confirmations enabled, open the local email inbox at `http://127.0.0.1:55424` and follow the confirmation link before signing in.
6. In the SQL editor, add that existing Auth user to `admin_profiles` as the first super admin. Replace the two example values:

   ```sql
   insert into public.admin_profiles (user_id, full_name, role)
   select id, 'Nama Admin', 'super_admin'
   from auth.users
   where email = 'email-admin@example.id'
   on conflict (user_id) do update
   set full_name = excluded.full_name,
       role = 'super_admin',
       is_active = true;
   ```

7. Run the Next.js application:

   ```powershell
   npm.cmd run dev
   ```

The local Auth URL is configured for `http://127.0.0.1:3000` and `http://localhost:3000` in `supabase/config.toml`. Supabase local services use alternate host ports (`55421`–`55432`) because the default Supabase ports fall inside a Windows excluded-port range on this development machine.

## Database workflow

- Add schema changes as new timestamped SQL files in `supabase/migrations/`.
- Rebuild local data with `npx supabase db reset`.
- Check database style and schema issues with `npx supabase db lint`.
- Run RLS tests with `npx supabase test db` when database tests are added.
- Before applying migrations to a hosted project, link the exact project reference and review the migration plan. Do not use local reset commands against a hosted project.

For a hosted project, configure the same environment variables locally, turn off public sign-up in the Supabase Auth settings, and configure the site's production URL and email confirmation settings. Apply reviewed migrations with the linked project's deployment workflow.

## Access and privacy notes

- Create administrator users from Supabase Auth; there is no public registration form.
- Admin authorization checks a verified Auth claim and an active `admin_profiles` row on the server. RLS enforces the same role and module permissions in Postgres.
- Editors can manage only modules assigned in `admin_profiles.assigned_modules`; assignments are limited to news, news categories, and galleries.
- UMKM owners' names and farmer-group or UMKM contact details are public only when approval metadata is recorded and the parent content is published.
- `content-media` and `admin-documents` are private buckets. Public image reads are limited to paths referenced by published content. Document access is limited to Super Admin and Admin Desa.
- Do not put `service_role`, secret, database password, or SMTP credentials in `.env.example`, `NEXT_PUBLIC_*` variables, or source control.
