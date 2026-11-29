import type { Service, ServiceCategory } from './types';

export const serviceCategories: ServiceCategory[] = [
  {
    slug: 'digital',
    name: { id: 'Pengembangan Digital', en: 'Digital Development' },
    requiresEthicsConsent: false,
    description: {
      id: 'Website, aplikasi, dan sistem yang membuat pekerjaan harian usaha Anda lebih cepat.',
      en: 'Websites, apps, and systems that make your daily business work faster.',
    },
  },
  {
    slug: 'akademik',
    name: { id: 'Akademik', en: 'Academic' },
    requiresEthicsConsent: true,
    description: {
      id: 'Pendampingan, penyuntingan, dan bimbingan. Bukan joki: isi tugas tetap dikerjakan oleh mahasiswa.',
      en: 'Mentoring, editing, and guidance. Not ghostwriting: the student still does the work.',
    },
  },
];

export const services: Service[] = [
  {
    slug: 'web-app',
    category: 'digital',
    name: { id: 'Web App & Website', en: 'Web App & Website' },
    description: {
      id: 'Situs profil usaha, katalog, atau aplikasi web dengan basis data. Termasuk desain responsif, SEO dasar, dan panduan pengelolaan konten.',
      en: 'Business profile sites, catalogues, or database-backed web apps. Includes responsive design, basic SEO, and a content management guide.',
    },
    priceFrom: 1500000,
    estDays: { min: 7, max: 21 },
    active: true,
  },
  {
    slug: 'mobile-app',
    category: 'digital',
    name: { id: 'Mobile App', en: 'Mobile App' },
    description: {
      id: 'Aplikasi Android dan iOS dari satu basis kode. Cocok untuk aplikasi internal, pencatatan, atau pendamping layanan yang sudah ada.',
      en: 'Android and iOS apps from a single codebase. Suited to internal tools, record keeping, or a companion to an existing service.',
    },
    priceFrom: 2500000,
    estDays: { min: 14, max: 30 },
    active: true,
  },
  {
    slug: 'landing-page',
    category: 'digital',
    name: { id: 'Landing Page', en: 'Landing Page' },
    description: {
      id: 'Satu halaman fokus untuk meluncurkan produk atau kampanye. Cepat dimuat, jelas ajakan bertindaknya, dan siap dihubungkan ke WhatsApp atau form.',
      en: 'A single focused page to launch a product or campaign. Fast to load, clear call to action, ready to connect to WhatsApp or a form.',
    },
    priceFrom: 750000,
    estDays: { min: 3, max: 7 },
    active: true,
  },
  {
    slug: 'sistem-pencatatan',
    category: 'digital',
    name: { id: 'Sistem Pencatatan', en: 'Record-Keeping System' },
    description: {
      id: 'Pengganti buku catatan: stok, penjualan, atau keuangan sederhana dengan rekap otomatis dan ekspor ke spreadsheet.',
      en: 'A replacement for paper records: stock, sales, or simple finance with automatic recaps and spreadsheet export.',
    },
    priceFrom: 2000000,
    estDays: { min: 10, max: 21 },
    active: true,
  },
  {
    slug: 'pendampingan-laprak',
    category: 'akademik',
    name: {
      id: 'Pendampingan Laprak & Makalah',
      en: 'Lab Report & Paper Mentoring',
    },
    description: {
      id: 'Bantuan menyusun kerangka, merapikan alur pembahasan, dan menjelaskan bagian yang belum dipahami. Anda tetap menulis isinya.',
      en: 'Help structuring the outline, tightening the discussion, and explaining parts you do not understand yet. You still write the content.',
    },
    priceFrom: 75000,
    estDays: { min: 2, max: 5 },
    active: true,
  },
  {
    slug: 'template-dokumen',
    category: 'akademik',
    name: { id: 'Template Dokumen', en: 'Document Templates' },
    description: {
      id: 'Template laporan, makalah, atau proposal dengan format siap pakai: daftar isi otomatis, penomoran, dan gaya tabel.',
      en: 'Report, paper, or proposal templates with ready formatting: automatic table of contents, numbering, and table styles.',
    },
    priceFrom: 50000,
    estDays: { min: 1, max: 3 },
    active: true,
  },
  {
    slug: 'penyuntingan',
    category: 'akademik',
    name: { id: 'Penyuntingan & Perapian Format', en: 'Editing & Formatting' },
    description: {
      id: 'Pemeriksaan ejaan, konsistensi istilah, dan perapian format sesuai pedoman kampus. Disertai catatan perbaikan.',
      en: 'Spelling checks, terminology consistency, and formatting to your campus guidelines. Includes a list of corrections.',
    },
    priceFrom: 45000,
    estDays: { min: 1, max: 3 },
    active: true,
  },
  {
    slug: 'bimbingan-materi',
    category: 'akademik',
    name: { id: 'Bimbingan & Penjelasan Materi', en: 'Tutoring & Subject Guidance' },
    description: {
      id: 'Sesi belajar untuk mata kuliah pemrograman, basis data, atau matematika dasar. Dijelaskan bertahap dengan latihan kecil.',
      en: 'Study sessions for programming, databases, or basic mathematics. Explained step by step with small exercises.',
    },
    priceFrom: 60000,
    estDays: { min: 1, max: 2 },
    active: true,
  },
];

export const getActiveServices = () => services.filter((service) => service.active);

export const getServicesByCategory = (categorySlug: string) =>
  getActiveServices().filter((service) => service.category === categorySlug);

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

export const getCategoryBySlug = (slug: string) =>
  serviceCategories.find((category) => category.slug === slug);

/** Dipakai server untuk memastikan persetujuan etika wajib pada layanan akademik. */
export const serviceRequiresEthicsConsent = (slug: string) => {
  const service = getServiceBySlug(slug);
  if (!service) return false;
  return getCategoryBySlug(service.category)?.requiresEthicsConsent ?? false;
};

export const formatIdr = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
