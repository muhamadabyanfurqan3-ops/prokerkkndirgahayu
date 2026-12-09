create type public.content_status as enum ('draft', 'published', 'archived');

create table public.admin_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null check (role in ('super_admin', 'admin_desa', 'editor')),
  assigned_modules text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint admin_profiles_assigned_modules_check
    check (assigned_modules <@ array['news', 'news_categories', 'galleries']::text[])
);

create table public.village_profile (
  id uuid primary key default gen_random_uuid(),
  profile_key text not null unique default 'main' check (profile_key = 'main'),
  village_name text not null default 'Desa Dirgahayu',
  history text,
  name_origin text,
  vision text,
  mission text[] not null default '{}',
  area_hectares numeric(12, 2) check (area_hectares is null or area_hectares >= 0),
  boundaries jsonb not null default '{}',
  population_total integer check (population_total is null or population_total >= 0),
  households_total integer check (households_total is null or households_total >= 0),
  office_address text,
  office_phone text,
  official_whatsapp text,
  office_hours text,
  map_url text,
  latitude numeric(9, 6) check (latitude is null or latitude between -90 and 90),
  longitude numeric(9, 6) check (longitude is null or longitude between -180 and 180),
  hero_image_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint village_profile_published_at_check check (status <> 'published' or published_at is not null),
  constraint village_profile_coordinates_check check ((latitude is null) = (longitude is null))
);

create table public.dusuns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  description text,
  head_name text,
  geography text,
  latitude numeric(9, 6) check (latitude is null or latitude between -90 and 90),
  longitude numeric(9, 6) check (longitude is null or longitude between -180 and 180),
  image_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint dusuns_published_at_check check (status <> 'published' or published_at is not null),
  constraint dusuns_coordinates_check check ((latitude is null) = (longitude is null))
);

create table public.officials (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  full_name text not null,
  position_title text not null,
  responsibilities text,
  term_start date,
  term_end date,
  dusun_id uuid references public.dusuns (id) on delete set null,
  photo_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint officials_published_at_check check (status <> 'published' or published_at is not null),
  constraint officials_term_check check (term_end is null or term_start is null or term_end >= term_start)
);

create table public.farmer_groups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  dusun_id uuid references public.dusuns (id) on delete set null,
  leader_name text,
  description text,
  photo_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint farmer_groups_published_at_check check (status <> 'published' or published_at is not null)
);

create table public.farmer_group_contacts (
  id uuid primary key default gen_random_uuid(),
  farmer_group_id uuid not null references public.farmer_groups (id) on delete cascade,
  contact_type text not null check (contact_type in ('phone', 'whatsapp')),
  contact_value text not null,
  publication_approved boolean not null default false,
  approved_by uuid references auth.users (id) on delete restrict,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (farmer_group_id, contact_type),
  constraint farmer_group_contacts_approval_check
    check (publication_approved = (approved_by is not null and approved_at is not null))
);

create table public.commodities (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  category text,
  description text,
  production_information text,
  photo_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint commodities_published_at_check check (status <> 'published' or published_at is not null)
);

create table public.farmer_group_commodities (
  farmer_group_id uuid not null references public.farmer_groups (id) on delete cascade,
  commodity_id uuid not null references public.commodities (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (farmer_group_id, commodity_id)
);

create table public.umkm (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  business_name text not null,
  category text,
  description text,
  address text,
  dusun_id uuid references public.dusuns (id) on delete set null,
  map_url text,
  latitude numeric(9, 6) check (latitude is null or latitude between -90 and 90),
  longitude numeric(9, 6) check (longitude is null or longitude between -180 and 180),
  photo_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint umkm_published_at_check check (status <> 'published' or published_at is not null),
  constraint umkm_coordinates_check check ((latitude is null) = (longitude is null))
);

create table public.umkm_public_owners (
  umkm_id uuid primary key references public.umkm (id) on delete cascade,
  owner_name text not null,
  publication_approved boolean not null default false,
  approved_by uuid references auth.users (id) on delete restrict,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint umkm_public_owners_approval_check
    check (publication_approved = (approved_by is not null and approved_at is not null))
);

create table public.umkm_contacts (
  id uuid primary key default gen_random_uuid(),
  umkm_id uuid not null references public.umkm (id) on delete cascade,
  contact_type text not null check (contact_type in ('phone', 'whatsapp')),
  contact_value text not null,
  publication_approved boolean not null default false,
  approved_by uuid references auth.users (id) on delete restrict,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (umkm_id, contact_type),
  constraint umkm_contacts_approval_check
    check (publication_approved = (approved_by is not null and approved_at is not null))
);

create table public.news_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  excerpt text,
  content text not null default '',
  category_id uuid not null references public.news_categories (id) on delete restrict,
  author_id uuid references auth.users (id) on delete set null,
  author_name text,
  featured_image_path text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint news_published_at_check check (status <> 'published' or published_at is not null)
);

create table public.galleries (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  description text,
  alt_text text not null,
  category text,
  image_path text not null,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint galleries_published_at_check check (status <> 'published' or published_at is not null)
);

create table public.site_settings (
  key text primary key check (key ~ '^[a-z][a-z0-9_]*$'),
  value jsonb not null default '{}',
  updated_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index officials_dusun_id_idx on public.officials (dusun_id);
create index farmer_groups_dusun_id_idx on public.farmer_groups (dusun_id);
create index umkm_dusun_id_idx on public.umkm (dusun_id);
create index news_category_id_status_idx on public.news (category_id, status, published_at desc);
create index galleries_status_published_at_idx on public.galleries (status, published_at desc);
create index farmer_group_commodities_commodity_id_idx on public.farmer_group_commodities (commodity_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public, anon, authenticated;

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'admin_profiles', 'village_profile', 'dusuns', 'officials', 'farmer_groups',
    'commodities', 'farmer_group_contacts', 'umkm', 'umkm_public_owners', 'umkm_contacts',
    'news_categories', 'news', 'galleries', 'site_settings'
  ] loop
    execute format(
      'create trigger %I before update on public.%I for each row execute function public.set_updated_at()',
      table_name || '_set_updated_at', table_name
    );
  end loop;
end;
$$;
