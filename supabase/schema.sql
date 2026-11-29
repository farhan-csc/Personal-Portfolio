-- ============================================================
-- Skema database Website Portofolio dan Jasa Muhammad Farhan
-- Sumber: dokumen ERD (7 tabel, 4 relasi) + Keamanan bagian 4.2
-- Jalankan di SQL Editor Supabase pada proyek percobaan lebih dulu.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- Tipe enum
-- ------------------------------------------------------------
create type project_category as enum ('web', 'mobile', 'other');
create type order_status as enum ('new', 'discussed', 'agreed', 'done', 'rejected', 'no_response');
create type app_locale as enum ('id', 'en');

-- ------------------------------------------------------------
-- Konten
-- ------------------------------------------------------------
create table service_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_id text not null,
  name_en text,
  requires_ethics_consent boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table services (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references service_categories(id) on delete restrict,
  slug text not null unique,
  name_id text not null,
  name_en text,
  description_id text not null,
  description_en text,
  price_from_idr integer not null check (price_from_idr >= 0),
  est_days_min integer,
  est_days_max integer,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    est_days_min is null
    or est_days_max is null
    or est_days_max >= est_days_min
  )
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_id text not null,
  title_en text,
  summary_id text not null,
  summary_en text,
  description_id text not null,
  description_en text,
  category project_category not null,
  tech_stack text[] not null default '{}',
  cover_image_url text,
  demo_url text,
  repo_url text,
  is_featured boolean not null default false,
  is_visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects(id) on delete cascade,
  image_url text not null,
  alt_id text,
  alt_en text,
  sort_order integer not null default 0
);

create table testimonials (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references services(id) on delete set null,
  author_name text not null,
  author_origin text,
  content_id text not null,
  content_en text,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create table faqs (
  id uuid primary key default gen_random_uuid(),
  question_id text not null,
  question_en text,
  answer_id text not null,
  answer_en text,
  sort_order integer not null default 0,
  is_visible boolean not null default true
);

-- ------------------------------------------------------------
-- Pesanan
-- ------------------------------------------------------------
create table orders (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references services(id) on delete restrict,
  name text not null check (char_length(name) between 2 and 80),
  contact text not null,
  description text not null check (char_length(description) between 20 and 2000),
  deadline date,
  budget_idr integer check (budget_idr is null or budget_idr >= 0),
  locale app_locale not null default 'id',
  ethics_consent boolean not null default false,
  status order_status not null default 'new',
  email_notified boolean not null default false,
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Indeks
-- ------------------------------------------------------------
create index services_category_idx on services (category_id, sort_order);
create index projects_category_idx on projects (category, sort_order);
create index project_images_project_idx on project_images (project_id, sort_order);
create index orders_status_created_idx on orders (status, created_at desc);

-- ------------------------------------------------------------
-- updated_at otomatis
-- ------------------------------------------------------------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger services_set_updated_at
before update on services
for each row execute function set_updated_at();

create trigger projects_set_updated_at
before update on projects
for each row execute function set_updated_at();

create trigger orders_set_updated_at
before update on orders
for each row execute function set_updated_at();

-- ------------------------------------------------------------
-- Row Level Security (Keamanan 4.2)
-- Pengunjung anonim hanya membaca konten yang tampil.
-- Tabel orders tidak punya policy: hanya service role (server) yang bisa akses.
-- ------------------------------------------------------------
alter table service_categories enable row level security;
alter table services enable row level security;
alter table projects enable row level security;
alter table project_images enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table orders enable row level security;

create policy service_categories_public_read
  on service_categories for select
  to anon, authenticated
  using (true);

create policy services_public_read
  on services for select
  to anon, authenticated
  using (is_active = true);

create policy projects_public_read
  on projects for select
  to anon, authenticated
  using (is_visible = true);

create policy project_images_public_read
  on project_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from projects p
      where p.id = project_images.project_id
        and p.is_visible = true
    )
  );

create policy testimonials_public_read
  on testimonials for select
  to anon, authenticated
  using (is_visible = true);

create policy faqs_public_read
  on faqs for select
  to anon, authenticated
  using (is_visible = true);

-- orders: sengaja tanpa policy untuk anon/authenticated.

-- ------------------------------------------------------------
-- Data contoh
-- ------------------------------------------------------------
insert into service_categories (slug, name_id, name_en, requires_ethics_consent, sort_order)
values
  ('digital', 'Pengembangan Digital', 'Digital Development', false, 1),
  ('akademik', 'Akademik', 'Academic', true, 2);

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'web-app', 'Web App & Website', 'Web App & Website',
  'Situs profil usaha, katalog, atau aplikasi web dengan basis data. Termasuk desain responsif, SEO dasar, dan panduan pengelolaan konten.',
  'Business profile sites, catalogues, or database-backed web apps. Includes responsive design, basic SEO, and a content management guide.',
  1500000, 7, 21, 1
from service_categories where slug = 'digital';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'mobile-app', 'Mobile App', 'Mobile App',
  'Aplikasi Android dan iOS dari satu basis kode. Cocok untuk aplikasi internal, pencatatan, atau pendamping layanan yang sudah ada.',
  'Android and iOS apps from a single codebase. Suited to internal tools, record keeping, or a companion to an existing service.',
  2500000, 14, 30, 2
from service_categories where slug = 'digital';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'landing-page', 'Landing Page', 'Landing Page',
  'Satu halaman fokus untuk meluncurkan produk atau kampanye. Cepat dimuat, jelas ajakan bertindaknya, dan siap dihubungkan ke WhatsApp atau form.',
  'A single focused page to launch a product or campaign. Fast to load, clear call to action, ready to connect to WhatsApp or a form.',
  750000, 3, 7, 3
from service_categories where slug = 'digital';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'sistem-pencatatan', 'Sistem Pencatatan', 'Record-Keeping System',
  'Pengganti buku catatan: stok, penjualan, atau keuangan sederhana dengan rekap otomatis dan ekspor ke spreadsheet.',
  'A replacement for paper records: stock, sales, or simple finance with automatic recaps and spreadsheet export.',
  2000000, 10, 21, 4
from service_categories where slug = 'digital';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'pendampingan-laprak', 'Pendampingan Laprak & Makalah', 'Lab Report & Paper Mentoring',
  'Bantuan menyusun kerangka, merapikan alur pembahasan, dan menjelaskan bagian yang belum dipahami. Anda tetap menulis isinya.',
  'Help structuring the outline, tightening the discussion, and explaining parts you do not understand yet. You still write the content.',
  75000, 2, 5, 1
from service_categories where slug = 'akademik';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'template-dokumen', 'Template Dokumen', 'Document Templates',
  'Template laporan, makalah, atau proposal dengan format siap pakai: daftar isi otomatis, penomoran, dan gaya tabel.',
  'Report, paper, or proposal templates with ready formatting: automatic table of contents, numbering, and table styles.',
  50000, 1, 3, 2
from service_categories where slug = 'akademik';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'penyuntingan', 'Penyuntingan & Perapian Format', 'Editing & Formatting',
  'Pemeriksaan ejaan, konsistensi istilah, dan perapian format sesuai pedoman kampus. Disertai catatan perbaikan.',
  'Spelling checks, terminology consistency, and formatting to your campus guidelines. Includes a list of corrections.',
  45000, 1, 3, 3
from service_categories where slug = 'akademik';

insert into services (
  category_id, slug, name_id, name_en, description_id, description_en,
  price_from_idr, est_days_min, est_days_max, sort_order
)
select id, 'bimbingan-materi', 'Bimbingan & Penjelasan Materi', 'Tutoring & Subject Guidance',
  'Sesi belajar untuk mata kuliah pemrograman, basis data, atau matematika dasar. Dijelaskan bertahap dengan latihan kecil.',
  'Study sessions for programming, databases, or basic mathematics. Explained step by step with small exercises.',
  60000, 1, 2, 4
from service_categories where slug = 'akademik';

insert into faqs (question_id, question_en, answer_id, answer_en, sort_order)
values
  (
    'Bagaimana cara memesan jasa?',
    'How do I order a service?',
    'Isi form pesan di halaman Layanan atau Kontak, atau tekan tombol WhatsApp pada layanan yang Anda minati.',
    'Fill in the order form on the Services or Contact page, or press the WhatsApp button on the service you want.',
    1
  ),
  (
    'Apakah layanan akademik termasuk joki?',
    'Are the academic services ghostwriting?',
    'Tidak. Layanan akademik di sini berupa pendampingan, penyuntingan, pembuatan template, dan bimbingan.',
    'No. Academic services here are mentoring, editing, template creation, and tutoring.',
    2
  );
