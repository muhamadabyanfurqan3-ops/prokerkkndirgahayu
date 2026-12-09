insert into public.dusuns (slug, name, head_name, status, published_at)
values
  ('palumbungan', 'Palumbungan', 'Pak Hendi', 'published', now()),
  ('gebrong', 'Gebrong', 'Bu Nining', 'published', now()),
  ('cilongkeang', 'Cilongkeang', 'Yaya Rohana', 'published', now()),
  ('trowek', 'Trowek', 'Deny', 'published', now()),
  ('cipeusing', 'Cipeusing', 'Risma', 'published', now()),
  ('cijontang', 'Cijontang', 'Mak Edah', 'published', now())
on conflict (slug) do update
set name = excluded.name,
    head_name = excluded.head_name,
    status = excluded.status,
    published_at = excluded.published_at;

insert into public.officials (slug, full_name, position_title, status, published_at)
values ('asep-budi-wahyudin', 'Asep Budi Wahyudin', 'Kepala Desa', 'published', now())
on conflict (slug) do update
set full_name = excluded.full_name,
    position_title = excluded.position_title,
    status = excluded.status,
    published_at = excluded.published_at;

insert into public.officials (slug, full_name, position_title, dusun_id, status, published_at)
select records.slug, records.full_name, 'Punduh', dusuns.id, 'published', now()
from (values
  ('punduh-palumbungan', 'Pak Hendi', 'palumbungan'),
  ('punduh-gebrong', 'Bu Nining', 'gebrong'),
  ('punduh-cilongkeang', 'Yaya Rohana', 'cilongkeang'),
  ('punduh-trowek', 'Deny', 'trowek'),
  ('punduh-cipeusing', 'Risma', 'cipeusing'),
  ('punduh-cijontang', 'Mak Edah', 'cijontang')
) as records(slug, full_name, dusun_slug)
join public.dusuns on dusuns.slug = records.dusun_slug
on conflict (slug) do update
set full_name = excluded.full_name,
    position_title = excluded.position_title,
    dusun_id = excluded.dusun_id,
    status = excluded.status,
    published_at = excluded.published_at;

insert into public.news_categories (slug, name)
values
  ('berita-desa', 'Berita Desa'),
  ('pengumuman', 'Pengumuman'),
  ('kegiatan-pemerintahan', 'Kegiatan Pemerintahan'),
  ('kegiatan-masyarakat', 'Kegiatan Masyarakat'),
  ('informasi-pertanian', 'Informasi Pertanian'),
  ('informasi-umkm', 'Informasi UMKM')
on conflict (slug) do update
set name = excluded.name,
    is_active = true;
