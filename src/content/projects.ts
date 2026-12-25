import type { Project } from './types';

/**
 * Konten proyek. Pada rilis pertama konten disimpan sebagai berkas
 * (PRD bagian 10); nanti bisa dipindah ke tabel `projects` di Supabase
 * tanpa mengubah komponen karena bentuk datanya sudah sama.
 */
export const projects: Project[] = [
  {
    slug: 'car-rental',
    title: { id: 'Car Rental', en: 'Car Rental' },
    summary: {
      id: 'Aplikasi penyewaan mobil untuk usaha: pesan mobil, verifikasi pembayaran, kelola armada, dan hitung denda otomatis dalam satu platform.',
      en: 'A car rental application for businesses: book vehicles, verify payments, manage fleets, and calculate late fees automatically in one platform.',
    },
    description: {
      id: 'Horizon Car Rental lahir dari permasalahan pemilik usaha rental mobil yang masih mengandalkan pencatatan manual. Jadwal sewa sering bentrok, bukti transfer tercecer, dan perhitungan denda keterlambatan rawan salah hitung. Mereka butuh sistem yang bisa diandalkan, tetapi tetap sederhana untuk digunakan.\n\nSaya merancang alur tiga langkah: pilih mobil, unggah dokumen, dan verifikasi pembayaran. Semua pengelolaan armada, rekening bank, dan laporan pendapatan dikumpulkan dalam satu dashboard admin. Pelanggan bisa memesan tanpa harus membuat akun, dan notifikasi status pesanan dikirim otomatis lewat WhatsApp dan Email.\n\nAplikasi berjalan di browser dan responsif di ponsel, karena banyak pelanggan mengaksesnya dari HP. Seluruh data transaksi, dokumen KTP/SIM, dan bukti pembayaran disimpan dengan aman menggunakan Laravel dan MySQL, dengan pembatasan akses ketat antara Admin dan Pelanggan. Untuk pengalaman lengkap, Anda dapat mencoba demo langsung atau melihat video demo untuk fitur yang lebih lengkap.',
      en: 'Horizon Car Rental was born from the struggles of car rental business owners who still relied on manual bookkeeping. Double bookings were common, payment proofs were scattered, and late fee calculations were prone to errors. They needed a reliable system that was still simple to use.\n\nI designed a three-step flow: choose a car, upload documents, and verify payment. All fleet management, bank accounts, and revenue reports are centralized in one admin dashboard. Customers can book without creating an account, and order status notifications are sent automatically via WhatsApp and Email.\n\nThe application runs in the browser and is responsive on mobile, as many customers access it from their phones. All transaction data, ID documents (KTP/SIM), and payment proofs are securely stored using Laravel and MySQL, with strict access control between Admin and Customers. For the complete experience, you can try the live demo or watch the demo video for more comprehensive features.',
    },
    nextSteps: [
      {
        id: 'Notifikasi WhatsApp & Email: Fitur ini tidak aktif di versi demo; silakan lihat video demo untuk pengalaman lengkap.',
        en: 'WhatsApp & Email Notifications: This feature is disabled in the live demo; please refer to the demo video for the complete experience.',
      },
      {
        id: 'Invoice PDF: Pembuatan invoice otomatis yang bisa diunduh pelanggan.',
        en: 'PDF Invoice: Automated invoice generation available for download.',
      },
      {
        id: 'Ulasan & Rating: Fitur bagi pelanggan untuk memberi penilaian setelah pesanan selesai.',
        en: 'Reviews & Ratings: Allows customers to rate and review after completing an order.',
      },
      {
        id: 'Lacak Pesanan Tamu: Halaman khusus untuk Tamu (tanpa login) memantau status pesanan.',
        en: 'Guest Order Tracking: A dedicated page for Guests (without login) to track their order status.',
      },
      {
        id: 'Riwayat Pesanan Pelanggan: Dashboard "Pesanan Saya" untuk pelanggan yang sudah login.',
        en: 'Customer Order History: A "My Orders" dashboard for logged-in customers.',
      },
    ],
    category: 'web',
    techStack: ['Laravel', 'MySQL', 'Tailwind CSS','Alpine.js'],
    cover: '/images/projects/Car-rental-1.webp',
    coverAlt: {
      id: 'Tampilan aplikasi penyewaan mobil dengan daftar kendaraan dan total pemesanan',
      en: 'Car rental app showing a list of vehicles and total bookings',
    },
    gallery: [
      {
        src: '/images/projects/Dashboard-car-rental.webp',
        alt: { id: 'Dashboard admin Horizon Car Rental menampilkan total pendapatan, grafik transaksi, dan daftar mobil terlaris', en: 'Horizon Car Rental admin dashboard showing total revenue, transaction chart, and top-selling cars' },
      },
      {
        src: '/images/projects/Car-rental-full.webp',
        alt: { id: 'Halaman detail mobil BMW M4 Competition dengan form pemesanan dan kalkulator total biaya sewa', en: 'BMW M4 Competition car detail page with booking form and rental cost calculator' },
      },
    ],
    demoUrl: 'https://car-rental-project-production-8b566515.up.railway.app',
    repoUrl: 'https://github.com/farhan-csc/Car---Rental-Project',
    videoUrl: 'https://youtube.com/watch?v=xxxxx',
    featured: true,
    year: 2026,
    role: { id: 'Desain & pengembangan penuh', en: 'Design & full-stack development' },
  },
  {
    slug: 'kopi-nusantara',
    title: { id: 'Kopi Nusantara', en: 'Kopi Nusantara' },
    summary: {
      id: 'Situs profil dan katalog untuk kedai kopi lokal, lengkap dengan cerita petani dan pemesanan lewat WhatsApp.',
      en: 'Profile site and catalogue for a local coffee shop, complete with farmer stories and WhatsApp ordering.',
    },
    description: {
      id: 'Pemilik Kopi Nusantara ingin pelanggan tahu dari mana biji kopinya berasal. Situs ini menempatkan cerita petani di depan, bukan sekadar daftar menu.\n\nSetiap varian kopi punya halaman sendiri berisi asal, proses, dan catatan rasa. Tombol pesan menyusun pesan WhatsApp otomatis berisi nama varian dan jumlah, sehingga pemilik kedai tidak perlu menanyakan ulang.\n\nGambar dioptimalkan dan dimuat bertahap agar halaman tetap ringan di koneksi seluler, dengan skor Lighthouse di atas 95 untuk performa.',
      en: 'The owner of Kopi Nusantara wanted customers to know where the beans come from. This site puts farmer stories first, not just a menu list.\n\nEvery coffee variant has its own page with origin, process, and tasting notes. The order button composes a WhatsApp message containing the variant name and quantity, so the owner never has to ask again.\n\nImages are optimised and lazy-loaded so the site stays light on mobile connections, with a Lighthouse performance score above 95.',
    },
    category: 'web',
    techStack: ['Next.js', 'Tailwind CSS', 'MDX', 'Vercel'],
    cover: '/images/projects/kopi-nusantara-cover.svg',
    coverAlt: {
      id: 'Halaman katalog kopi dengan kartu produk dan foto biji kopi',
      en: 'Coffee catalogue page with product cards and a photo of beans',
    },
    gallery: [
      {
        src: '/images/projects/kopi-nusantara-1.svg',
        alt: { id: 'Halaman cerita petani kopi', en: 'Coffee farmer story page' },
      },
      {
        src: '/images/projects/kopi-nusantara-2.svg',
        alt: { id: 'Kartu produk dengan catatan rasa', en: 'Product card with tasting notes' },
      },
    ],
    demoUrl: 'https://example.com/kopi-nusantara',
    repoUrl: 'https://github.com/muhammadfarhan/kopi-nusantara',
    featured: true,
    year: 2025,
    role: { id: 'Desain, pengembangan, penulisan konten', en: 'Design, development, copywriting' },
  },
  {
    slug: 'jadwal-kuliah',
    title: { id: 'Jadwal Kuliah', en: 'Campus Schedule' },
    summary: {
      id: 'Aplikasi ponsel untuk menyusun jadwal kuliah, mengingatkan kelas, dan menghitung kehadiran per mata kuliah.',
      en: 'A mobile app to arrange class schedules, remind students of lectures, and track attendance per course.',
    },
    description: {
      id: 'Mahasiswa sering menyalin jadwal dari portal kampus ke catatan yang akhirnya tercecer. Aplikasi ini menyatukan jadwal, pengingat, dan persentase kehadiran dalam satu tempat.\n\nSaya memakai React Native dan Expo agar satu basis kode berjalan di Android dan iOS. Data tersimpan lokal dengan SQLite sehingga tetap bisa dibuka tanpa internet, lalu disinkronkan saat jaringan tersedia.\n\nPengingat dibuat 15 menit sebelum kelas dan bisa dimatikan per mata kuliah. Tampilan memakai satu warna aksen agar informasi penting langsung terlihat.',
      en: 'Students often copy schedules from the campus portal into notes that eventually get lost. This app brings schedule, reminders, and attendance percentage into one place.\n\nI used React Native and Expo so a single codebase runs on Android and iOS. Data is stored locally with SQLite, so it still opens offline and syncs when a connection returns.\n\nReminders fire 15 minutes before class and can be disabled per course. The interface uses a single accent colour so the important information stands out immediately.',
    },
    category: 'mobile',
    techStack: ['React Native', 'Expo', 'SQLite', 'TypeScript'],
    cover: '/images/projects/jadwal-kuliah-cover.svg',
    coverAlt: {
      id: 'Layar jadwal mingguan pada aplikasi ponsel',
      en: 'Weekly schedule screen in a mobile app',
    },
    gallery: [
      {
        src: '/images/projects/jadwal-kuliah-1.svg',
        alt: { id: 'Tampilan jadwal mingguan', en: 'Weekly schedule view' },
      },
      {
        src: '/images/projects/jadwal-kuliah-2.svg',
        alt: { id: 'Ringkasan persentase kehadiran', en: 'Attendance percentage summary' },
      },
    ],
    demoUrl: 'https://example.com/jadwal-kuliah',
    repoUrl: 'https://github.com/muhammadfarhan/jadwal-kuliah',
    featured: true,
    year: 2025,
    role: { id: 'Desain & pengembangan aplikasi', en: 'App design & development' },
  },
  {
    slug: 'dashboard-stok',
    title: { id: 'Dashboard Stok Gudang', en: 'Warehouse Stock Dashboard' },
    summary: {
      id: 'Papan pantau stok untuk distributor kecil: peringatan barang menipis, riwayat mutasi, dan ekspor laporan.',
      en: 'Stock monitoring board for small distributors: low-stock alerts, movement history, and report exports.',
    },
    description: {
      id: 'Distributor kecil biasanya tahu stoknya menipis setelah pelanggan bertanya. Dashboard ini memberi peringatan lebih awal dan mencatat setiap mutasi barang.\n\nSaya membangun tabel data yang tetap cepat dipakai pada 10.000 baris: pencarian, filter per gudang, dan pengurutan tanpa memuat ulang halaman. Angka ringkasan dihitung di server agar tidak membebani perangkat pengguna.\n\nLaporan bulanan bisa diunduh sebagai CSV untuk dibuka di Excel. Setiap perubahan stok menyimpan nama pengguna dan waktu, sehingga selisih mudah ditelusuri.',
      en: 'Small distributors usually learn that stock is running low only after a customer asks. This dashboard gives earlier warnings and records every stock movement.\n\nI built a data table that stays fast at 10,000 rows: search, per-warehouse filters, and sorting without page reloads. Summary figures are computed on the server so they do not tax the user device.\n\nMonthly reports export to CSV for Excel. Every stock change stores the user name and timestamp, making discrepancies easy to trace.',
    },
    category: 'web',
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'Recharts'],
    cover: '/images/projects/dashboard-stok-cover.svg',
    coverAlt: {
      id: 'Dashboard dengan grafik stok dan tabel peringatan',
      en: 'Dashboard with stock charts and an alert table',
    },
    gallery: [
      {
        src: '/images/projects/dashboard-stok-1.svg',
        alt: { id: 'Tabel stok dengan filter gudang', en: 'Stock table with warehouse filters' },
      },
      {
        src: '/images/projects/dashboard-stok-2.svg',
        alt: { id: 'Grafik mutasi barang bulanan', en: 'Monthly stock movement chart' },
      },
    ],
    demoUrl: 'https://example.com/dashboard-stok',
    repoUrl: 'https://github.com/muhammadfarhan/dashboard-stok',
    featured: true,
    year: 2025,
    role: { id: 'Pengembangan penuh', en: 'Full-stack development' },
  },
  {
    slug: 'kit-laprak',
    title: { id: 'Kit Laporan Praktikum', en: 'Lab Report Kit' },
    summary: {
      id: 'Kumpulan template dan panduan format laporan praktikum untuk mahasiswa teknik, dari sampul sampai lampiran.',
      en: 'A set of templates and formatting guides for engineering lab reports, from cover to appendix.',
    },
    description: {
      id: 'Banyak mahasiswa kehilangan nilai bukan karena isi laporannya lemah, tetapi karena formatnya berantakan. Kit ini menyediakan kerangka yang sudah rapi dan panduan mengisinya.\n\nIsinya: template sampul, daftar isi otomatis, gaya penomoran gambar dan tabel, serta contoh bab pembahasan. Semua dibuat di perangkat lunak yang biasa dipakai mahasiswa, tanpa perlu memasang aplikasi tambahan.\n\nPanduan singkat berisi kesalahan format yang paling sering muncul dan cara memperbaikinya dalam satu menit. Kit ini bersifat pendampingan: isi laporan tetap dikerjakan oleh mahasiswa.',
      en: 'Many students lose marks not because their report content is weak, but because the formatting is a mess. This kit provides a clean skeleton and a guide for filling it in.\n\nIt includes cover templates, an automatic table of contents, figure and table numbering styles, and a sample discussion chapter. Everything is built in software students already use, with no extra installation.\n\nThe short guide covers the most common formatting mistakes and how to fix them in a minute. This is mentoring material: the report itself is still written by the student.',
    },
    category: 'other',
    techStack: ['Microsoft Word', 'LaTeX', 'Panduan PDF'],
    cover: '/images/projects/kit-laprak-cover.svg',
    coverAlt: {
      id: 'Susunan halaman template laporan praktikum',
      en: 'Layout of lab report template pages',
    },
    gallery: [
      {
        src: '/images/projects/kit-laprak-1.svg',
        alt: { id: 'Halaman sampul dan daftar isi otomatis', en: 'Cover page and automatic table of contents' },
      },
      {
        src: '/images/projects/kit-laprak-2.svg',
        alt: { id: 'Panduan penomoran gambar dan tabel', en: 'Guide to figure and table numbering' },
      },
    ],
    demoUrl: 'https://example.com/kit-laprak',
    featured: true,
    year: 2024,
    role: { id: 'Penyusunan template & panduan', en: 'Template and guide authoring' },
  },
  {
    slug: 'portofolio',
    title: { id: 'Situs Portofolio Ini', en: 'This Portfolio Site' },
    summary: {
      id: 'Situs yang sedang Anda baca: dua bahasa, form pesanan tervalidasi, dan skor aksesibilitas tinggi.',
      en: 'The site you are reading: two languages, a validated order form, and strong accessibility scores.',
    },
    description: {
      id: 'Situs ini dibangun sebagai etalase sekaligus bukti kerja. Semua keputusan desain dan teknisnya tercatat dalam dokumen PRD, SRS, ERD, dan Keamanan yang bisa diminta lewat kontak.\n\nRouting dua bahasa memakai prefiks /id dan /en dengan konten yang disimpan berdampingan, sehingga menambah terjemahan tidak mengubah struktur halaman. Form pesanan divalidasi di server, dilindungi honeypot, batas laju, dan captcha opsional.\n\nTampilan memakai satu keluarga huruf variabel, satu warna aksen, dan animasi ringan yang otomatis berhenti bila pengguna memilih mengurangi gerak.',
      en: 'This site works as a shop window and as proof of work. Every design and engineering decision is documented in the PRD, SRS, ERD, and Security documents available on request.\n\nTwo-language routing uses /id and /en prefixes with content stored side by side, so adding translations never changes the page structure. The order form is validated on the server and protected by a honeypot, rate limiting, and optional captcha.\n\nThe interface uses one variable type family, one accent colour, and light animation that stops automatically when a visitor prefers reduced motion.',
    },
    category: 'web',
    techStack: ['Next.js', 'Tailwind CSS', 'Zod', 'Supabase'],
    cover: '/images/projects/portofolio-cover.svg',
    coverAlt: {
      id: 'Halaman beranda situs portofolio dengan judul besar',
      en: 'Portfolio home page with a large headline',
    },
    gallery: [
      {
        src: '/images/projects/portofolio-1.svg',
        alt: { id: 'Kartu proyek tersusun seperti kipas', en: 'Project cards arranged like a fan' },
      },
      {
        src: '/images/projects/portofolio-2.svg',
        alt: { id: 'Form pemesanan jasa di ponsel', en: 'Service order form on mobile' },
      },
    ],
    repoUrl: 'https://github.com/muhammadfarhan/portofolio',
    featured: false,
    year: 2026,
    role: { id: 'Desain & pengembangan penuh', en: 'Design & full-stack development' },
  },
];

export const getProjects = () => projects;

export const getFeaturedProjects = (limit = 5) =>
  projects.filter((project) => project.featured).slice(0, limit);

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const projectCategories = ['web', 'mobile', 'other'] as const;
