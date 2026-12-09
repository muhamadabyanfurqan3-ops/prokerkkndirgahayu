create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to anon, authenticated;

create or replace function private.has_any_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select exists (
    select 1
    from public.admin_profiles as profile
    where profile.user_id = (select auth.uid())
      and profile.is_active
      and profile.role = any (allowed_roles)
  );
$$;

create or replace function private.can_manage_content(area text)
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select exists (
    select 1
    from public.admin_profiles as profile
    where profile.user_id = (select auth.uid())
      and profile.is_active
      and (
        profile.role in ('super_admin', 'admin_desa')
        or (
          profile.role = 'editor'
          and area = any (profile.assigned_modules)
        )
      )
  );
$$;

create or replace function private.is_public_media(object_path text)
returns boolean
language sql
stable
security definer
set search_path = ''
set row_security = off
as $$
  select
    exists (select 1 from public.village_profile where hero_image_path = object_path and status = 'published')
    or exists (select 1 from public.officials where photo_path = object_path and status = 'published')
    or exists (select 1 from public.dusuns where image_path = object_path and status = 'published')
    or exists (select 1 from public.farmer_groups where photo_path = object_path and status = 'published')
    or exists (select 1 from public.commodities where photo_path = object_path and status = 'published')
    or exists (select 1 from public.umkm where photo_path = object_path and status = 'published')
    or exists (select 1 from public.news where featured_image_path = object_path and status = 'published')
    or exists (select 1 from public.galleries where image_path = object_path and status = 'published');
$$;

revoke all on function private.has_any_role(text[]) from public, anon;
revoke all on function private.can_manage_content(text) from public, anon;
revoke all on function private.is_public_media(text) from public, anon;
grant execute on function private.has_any_role(text[]) to authenticated;
grant execute on function private.can_manage_content(text) to authenticated;
grant execute on function private.is_public_media(text) to anon, authenticated;

revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant usage on type public.content_status to anon, authenticated;

grant select on public.village_profile, public.dusuns, public.officials,
  public.farmer_groups, public.farmer_group_contacts, public.commodities, public.farmer_group_commodities,
  public.umkm, public.umkm_public_owners, public.umkm_contacts,
  public.news_categories, public.news, public.galleries
to anon, authenticated;

grant select, insert, update, delete on public.admin_profiles, public.village_profile,
  public.dusuns, public.officials, public.farmer_groups, public.commodities,
  public.farmer_group_contacts, public.farmer_group_commodities, public.umkm, public.umkm_public_owners,
  public.umkm_contacts, public.news_categories, public.news, public.galleries,
  public.site_settings
to authenticated;

alter table public.admin_profiles enable row level security;
alter table public.village_profile enable row level security;
alter table public.dusuns enable row level security;
alter table public.officials enable row level security;
alter table public.farmer_groups enable row level security;
alter table public.farmer_group_contacts enable row level security;
alter table public.commodities enable row level security;
alter table public.farmer_group_commodities enable row level security;
alter table public.umkm enable row level security;
alter table public.umkm_public_owners enable row level security;
alter table public.umkm_contacts enable row level security;
alter table public.news_categories enable row level security;
alter table public.news enable row level security;
alter table public.galleries enable row level security;
alter table public.site_settings enable row level security;

create policy "Admins can read own profile"
  on public.admin_profiles for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Super admins can read all admin profiles"
  on public.admin_profiles for select to authenticated
  using ((select private.has_any_role(array['super_admin'])));
create policy "Super admins can add admin profiles"
  on public.admin_profiles for insert to authenticated
  with check ((select private.has_any_role(array['super_admin'])));
create policy "Super admins can update admin profiles"
  on public.admin_profiles for update to authenticated
  using ((select private.has_any_role(array['super_admin'])))
  with check ((select private.has_any_role(array['super_admin'])));
create policy "Super admins can remove admin profiles"
  on public.admin_profiles for delete to authenticated
  using ((select private.has_any_role(array['super_admin'])));

create policy "Public can read published village profile"
  on public.village_profile for select to anon, authenticated
  using (status = 'published');
create policy "Content managers can read all village profile versions"
  on public.village_profile for select to authenticated
  using ((select private.can_manage_content('village_profile')));
create policy "Content managers can add village profile"
  on public.village_profile for insert to authenticated
  with check ((select private.can_manage_content('village_profile')));
create policy "Content managers can update village profile"
  on public.village_profile for update to authenticated
  using ((select private.can_manage_content('village_profile')))
  with check ((select private.can_manage_content('village_profile')));
create policy "Content managers can remove village profile"
  on public.village_profile for delete to authenticated
  using ((select private.can_manage_content('village_profile')));

create policy "Public can read published dusuns"
  on public.dusuns for select to anon, authenticated using (status = 'published');
create policy "Content managers can read all dusuns"
  on public.dusuns for select to authenticated using ((select private.can_manage_content('dusuns')));
create policy "Content managers can add dusuns"
  on public.dusuns for insert to authenticated with check ((select private.can_manage_content('dusuns')));
create policy "Content managers can update dusuns"
  on public.dusuns for update to authenticated
  using ((select private.can_manage_content('dusuns')))
  with check ((select private.can_manage_content('dusuns')));
create policy "Content managers can remove dusuns"
  on public.dusuns for delete to authenticated using ((select private.can_manage_content('dusuns')));

create policy "Public can read published officials"
  on public.officials for select to anon, authenticated using (status = 'published');
create policy "Content managers can read all officials"
  on public.officials for select to authenticated using ((select private.can_manage_content('officials')));
create policy "Content managers can add officials"
  on public.officials for insert to authenticated with check ((select private.can_manage_content('officials')));
create policy "Content managers can update officials"
  on public.officials for update to authenticated
  using ((select private.can_manage_content('officials')))
  with check ((select private.can_manage_content('officials')));
create policy "Content managers can remove officials"
  on public.officials for delete to authenticated using ((select private.can_manage_content('officials')));

create policy "Public can read published farmer groups"
  on public.farmer_groups for select to anon, authenticated using (status = 'published');
create policy "Content managers can read all farmer groups"
  on public.farmer_groups for select to authenticated using ((select private.can_manage_content('agriculture')));
create policy "Content managers can add farmer groups"
  on public.farmer_groups for insert to authenticated with check ((select private.can_manage_content('agriculture')));
create policy "Content managers can update farmer groups"
  on public.farmer_groups for update to authenticated
  using ((select private.can_manage_content('agriculture')))
  with check ((select private.can_manage_content('agriculture')));
create policy "Content managers can remove farmer groups"
  on public.farmer_groups for delete to authenticated using ((select private.can_manage_content('agriculture')));

create policy "Public can read approved farmer group contacts"
  on public.farmer_group_contacts for select to anon, authenticated
  using (
    publication_approved
    and exists (
      select 1 from public.farmer_groups as farmer_group
      where farmer_group.id = public.farmer_group_contacts.farmer_group_id
        and farmer_group.status = 'published'
    )
  );
create policy "Agriculture managers can read all farmer group contacts"
  on public.farmer_group_contacts for select to authenticated
  using ((select private.can_manage_content('agriculture')));
create policy "Agriculture managers can add farmer group contacts"
  on public.farmer_group_contacts for insert to authenticated
  with check (
    (select private.can_manage_content('agriculture'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Agriculture managers can update farmer group contacts"
  on public.farmer_group_contacts for update to authenticated
  using ((select private.can_manage_content('agriculture')))
  with check (
    (select private.can_manage_content('agriculture'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Agriculture managers can remove farmer group contacts"
  on public.farmer_group_contacts for delete to authenticated
  using ((select private.can_manage_content('agriculture')));

create policy "Public can read published commodities"
  on public.commodities for select to anon, authenticated using (status = 'published');
create policy "Content managers can read all commodities"
  on public.commodities for select to authenticated using ((select private.can_manage_content('agriculture')));
create policy "Content managers can add commodities"
  on public.commodities for insert to authenticated with check ((select private.can_manage_content('agriculture')));
create policy "Content managers can update commodities"
  on public.commodities for update to authenticated
  using ((select private.can_manage_content('agriculture')))
  with check ((select private.can_manage_content('agriculture')));
create policy "Content managers can remove commodities"
  on public.commodities for delete to authenticated using ((select private.can_manage_content('agriculture')));

create policy "Public can read links for published farmer content"
  on public.farmer_group_commodities for select to anon, authenticated
  using (
    exists (select 1 from public.farmer_groups as farmer_group where farmer_group.id = farmer_group_id and farmer_group.status = 'published')
    and exists (select 1 from public.commodities as commodity where commodity.id = commodity_id and commodity.status = 'published')
  );
create policy "Content managers can read all farmer content links"
  on public.farmer_group_commodities for select to authenticated
  using ((select private.can_manage_content('agriculture')));
create policy "Content managers can add farmer content links"
  on public.farmer_group_commodities for insert to authenticated
  with check ((select private.can_manage_content('agriculture')));
create policy "Content managers can remove farmer content links"
  on public.farmer_group_commodities for delete to authenticated
  using ((select private.can_manage_content('agriculture')));

create policy "Public can read published UMKM"
  on public.umkm for select to anon, authenticated using (status = 'published');
create policy "Content managers can read all UMKM"
  on public.umkm for select to authenticated using ((select private.can_manage_content('umkm')));
create policy "Content managers can add UMKM"
  on public.umkm for insert to authenticated with check ((select private.can_manage_content('umkm')));
create policy "Content managers can update UMKM"
  on public.umkm for update to authenticated
  using ((select private.can_manage_content('umkm')))
  with check ((select private.can_manage_content('umkm')));
create policy "Content managers can remove UMKM"
  on public.umkm for delete to authenticated using ((select private.can_manage_content('umkm')));

create policy "Public can read approved UMKM owner names"
  on public.umkm_public_owners for select to anon, authenticated
  using (
    publication_approved
    and exists (
      select 1 from public.umkm
      where umkm.id = public.umkm_public_owners.umkm_id and umkm.status = 'published'
    )
  );
create policy "Content managers can read all UMKM owner details"
  on public.umkm_public_owners for select to authenticated
  using ((select private.can_manage_content('umkm')));
create policy "Content managers can add UMKM owner details"
  on public.umkm_public_owners for insert to authenticated
  with check (
    (select private.can_manage_content('umkm'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Content managers can update UMKM owner details"
  on public.umkm_public_owners for update to authenticated
  using ((select private.can_manage_content('umkm')))
  with check (
    (select private.can_manage_content('umkm'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Content managers can remove UMKM owner details"
  on public.umkm_public_owners for delete to authenticated
  using ((select private.can_manage_content('umkm')));

create policy "Public can read approved UMKM contacts"
  on public.umkm_contacts for select to anon, authenticated
  using (
    publication_approved
    and exists (
      select 1 from public.umkm
      where umkm.id = public.umkm_contacts.umkm_id and umkm.status = 'published'
    )
  );
create policy "Content managers can read all UMKM contacts"
  on public.umkm_contacts for select to authenticated
  using ((select private.can_manage_content('umkm')));
create policy "Content managers can add UMKM contacts"
  on public.umkm_contacts for insert to authenticated
  with check (
    (select private.can_manage_content('umkm'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Content managers can update UMKM contacts"
  on public.umkm_contacts for update to authenticated
  using ((select private.can_manage_content('umkm')))
  with check (
    (select private.can_manage_content('umkm'))
    and (not publication_approved or approved_by = (select auth.uid()))
  );
create policy "Content managers can remove UMKM contacts"
  on public.umkm_contacts for delete to authenticated
  using ((select private.can_manage_content('umkm')));

create policy "Public can read active news categories"
  on public.news_categories for select to anon, authenticated using (is_active);
create policy "Assigned editors can read news categories"
  on public.news_categories for select to authenticated using ((select private.can_manage_content('news_categories')));
create policy "Assigned editors can add news categories"
  on public.news_categories for insert to authenticated with check ((select private.can_manage_content('news_categories')));
create policy "Assigned editors can update news categories"
  on public.news_categories for update to authenticated
  using ((select private.can_manage_content('news_categories')))
  with check ((select private.can_manage_content('news_categories')));
create policy "Assigned editors can remove news categories"
  on public.news_categories for delete to authenticated using ((select private.can_manage_content('news_categories')));

create policy "Public can read published news"
  on public.news for select to anon, authenticated using (status = 'published');
create policy "Assigned editors can read all news"
  on public.news for select to authenticated using ((select private.can_manage_content('news')));
create policy "Assigned editors can add news"
  on public.news for insert to authenticated with check ((select private.can_manage_content('news')));
create policy "Assigned editors can update news"
  on public.news for update to authenticated
  using ((select private.can_manage_content('news')))
  with check ((select private.can_manage_content('news')));
create policy "Assigned editors can remove news"
  on public.news for delete to authenticated using ((select private.can_manage_content('news')));

create policy "Public can read published gallery entries"
  on public.galleries for select to anon, authenticated using (status = 'published');
create policy "Assigned editors can read all gallery entries"
  on public.galleries for select to authenticated using ((select private.can_manage_content('galleries')));
create policy "Assigned editors can add gallery entries"
  on public.galleries for insert to authenticated with check ((select private.can_manage_content('galleries')));
create policy "Assigned editors can update gallery entries"
  on public.galleries for update to authenticated
  using ((select private.can_manage_content('galleries')))
  with check ((select private.can_manage_content('galleries')));
create policy "Assigned editors can remove gallery entries"
  on public.galleries for delete to authenticated using ((select private.can_manage_content('galleries')));

create policy "Only super admins can read site settings"
  on public.site_settings for select to authenticated
  using ((select private.has_any_role(array['super_admin'])));
create policy "Only super admins can add site settings"
  on public.site_settings for insert to authenticated
  with check ((select private.has_any_role(array['super_admin'])));
create policy "Only super admins can update site settings"
  on public.site_settings for update to authenticated
  using ((select private.has_any_role(array['super_admin'])))
  with check ((select private.has_any_role(array['super_admin'])));
create policy "Only super admins can remove site settings"
  on public.site_settings for delete to authenticated
  using ((select private.has_any_role(array['super_admin'])));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('content-media', 'content-media', false, 8388608, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('admin-documents', 'admin-documents', false, 10485760, array['application/pdf'])
on conflict (id) do update
set name = excluded.name,
    public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can read media referenced by published content"
  on storage.objects for select to anon
  using (bucket_id = 'content-media' and (select private.is_public_media(name)));
create policy "Content managers can read assigned content media"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'content-media'
    and (select private.can_manage_content((storage.foldername(name))[1]))
  );
create policy "Content managers can upload content media"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'content-media'
    and (select private.can_manage_content((storage.foldername(name))[1]))
  );
create policy "Content managers can update content media"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'content-media'
    and (select private.can_manage_content((storage.foldername(name))[1]))
  )
  with check (
    bucket_id = 'content-media'
    and (select private.can_manage_content((storage.foldername(name))[1]))
  );
create policy "Content managers can delete content media"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'content-media'
    and (select private.can_manage_content((storage.foldername(name))[1]))
  );

create policy "Village admins can read administrative documents"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'admin-documents'
    and (select private.has_any_role(array['super_admin', 'admin_desa']))
  );
create policy "Village admins can upload administrative documents"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'admin-documents'
    and (select private.has_any_role(array['super_admin', 'admin_desa']))
  );
create policy "Village admins can update administrative documents"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'admin-documents'
    and (select private.has_any_role(array['super_admin', 'admin_desa']))
  )
  with check (
    bucket_id = 'admin-documents'
    and (select private.has_any_role(array['super_admin', 'admin_desa']))
  );
create policy "Village admins can delete administrative documents"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'admin-documents'
    and (select private.has_any_role(array['super_admin', 'admin_desa']))
  );
