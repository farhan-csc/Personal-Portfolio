import type { Faq, Testimonial } from './types';

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    authorName: 'Rani',
    authorOrigin: { id: 'Pemilik Kedai Kopi, Bandung', en: 'Coffee Shop Owner, Bandung' },
    content: {
      id: 'Farhan menanyakan dulu bagaimana kedai saya bekerja, baru membuat situsnya. Pesanan lewat WhatsApp sekarang langsung berisi varian dan jumlah, jadi saya tidak perlu tanya ulang.',
      en: 'Farhan asked how my shop actually works before building anything. WhatsApp orders now arrive with the variant and quantity, so I never have to ask again.',
    },
    serviceSlug: 'web-app',
  },
  {
    id: 't2',
    authorName: 'Dimas',
    authorOrigin: { id: 'Mahasiswa Teknik, Yogyakarta', en: 'Engineering Student, Yogyakarta' },
    content: {
      id: 'Saya minta bantuan format laprak yang selalu berantakan. Yang saya dapat bukan laporan jadi, tapi cara memperbaikinya dan template yang tinggal saya isi.',
      en: 'I asked for help with lab reports that were always a mess. What I got was not a finished report, but a way to fix it and a template I could fill in myself.',
    },
    serviceSlug: 'pendampingan-laprak',
  },
  {
    id: 't3',
    authorName: 'Bu Sari',
    authorOrigin: { id: 'Pemilik Toko Bahan Bangunan, Bekasi', en: 'Building Supplies Store Owner, Bekasi' },
    content: {
      id: 'Awalnya saya ragu karena harga aplikasi biasanya mahal. Farhan memberi pilihan bertahap: mulai dari pencatatan stok dulu, fitur lain menyusul.',
      en: 'I hesitated because apps usually cost a lot. Farhan offered a staged plan: start with stock records, add other features later.',
    },
    serviceSlug: 'sistem-pencatatan',
  },
  {
    id: 't4',
    authorName: 'Alya',
    authorOrigin: { id: 'Mahasiswa Sistem Informasi, Surabaya', en: 'Information Systems Student, Surabaya' },
    content: {
      id: 'Sesi bimbingannya santai tapi jelas. Saya diminta mencoba sendiri dulu, lalu kesalahannya dibahas satu per satu sampai paham.',
      en: 'The tutoring sessions were relaxed but clear. I was asked to try first, then we went through each mistake until it clicked.',
    },
    serviceSlug: 'bimbingan-materi',
  },
];

export const getTestimonials = () => testimonials;

export const faqs: Faq[] = [
  {
    id: 'f1',
    question: {
      id: 'Bagaimana cara memesan jasa?',
      en: 'How do I order a service?',
    },
    answer: {
      id: 'Isi form pesan di halaman Layanan atau Kontak, atau tekan tombol WhatsApp pada layanan yang Anda minati. Saya membalas dalam 1×24 jam pada hari kerja untuk membahas kebutuhan, harga, dan tenggat.',
      en: 'Fill in the order form on the Services or Contact page, or press the WhatsApp button on the service you want. I reply within 24 hours on weekdays to discuss scope, price, and deadline.',
    },
  },
  {
    id: 'f2',
    question: {
      id: 'Apakah layanan akademik termasuk joki?',
      en: 'Are the academic services ghostwriting?',
    },
    answer: {
      id: 'Tidak. Layanan akademik di sini berupa pendampingan, penyuntingan, pembuatan template, dan bimbingan. Saya tidak mengerjakan tugas menggantikan Anda, dan saya tidak meminta akun atau kata sandi kampus.',
      en: 'No. Academic services here are mentoring, editing, template creation, and tutoring. I do not do assignments in your place, and I never ask for campus accounts or passwords.',
    },
  },
  {
    id: 'f3',
    question: {
      id: 'Bagaimana pembayaran dilakukan?',
      en: 'How does payment work?',
    },
    answer: {
      id: 'Pembayaran dibagi dua: 50% saat kesepakatan untuk mengunci jadwal, dan 50% setelah pekerjaan selesai dan Anda menyetujui hasilnya. Transfer bank atau e-wallet. Pembayaran online lewat situs belum tersedia.',
      en: 'Payment is split in two: 50% on agreement to lock the schedule, and 50% once the work is done and you approve it. Bank transfer or e-wallet. Online payment through this site is not available yet.',
    },
  },
  {
    id: 'f4',
    question: {
      id: 'Berapa lama pengerjaan sebuah proyek?',
      en: 'How long does a project take?',
    },
    answer: {
      id: 'Setiap kartu layanan mencantumkan estimasi hari. Proyek kecil seperti landing page biasanya 3–7 hari, sedangkan aplikasi dengan basis data bisa 2–4 minggu. Tenggat pasti disepakati sebelum mulai.',
      en: 'Each service card lists an estimated number of days. Small projects such as a landing page usually take 3–7 days, while database-backed apps can take 2–4 weeks. The exact deadline is agreed before work starts.',
    },
  },
  {
    id: 'f5',
    question: {
      id: 'Apakah ada revisi?',
      en: 'Are revisions included?',
    },
    answer: {
      id: 'Ya. Setiap proyek mendapat dua putaran revisi dalam lingkup yang sudah disepakati. Perubahan di luar lingkup dihitung sebagai pekerjaan tambahan dan diberitahukan lebih dulu.',
      en: 'Yes. Every project includes two rounds of revision within the agreed scope. Changes outside that scope count as additional work and are quoted upfront.',
    },
  },
  {
    id: 'f6',
    question: {
      id: 'Siapa yang memiliki hasil pekerjaan?',
      en: 'Who owns the finished work?',
    },
    answer: {
      id: 'Setelah pembayaran lunas, kode dan aset proyek menjadi milik Anda. Saya menyimpan hak untuk menampilkannya sebagai portofolio, kecuali Anda meminta sebaliknya.',
      en: 'Once payment is complete, the code and project assets are yours. I keep the right to show the work in my portfolio unless you ask me not to.',
    },
  },
  {
    id: 'f7',
    question: {
      id: 'Bagaimana data saya digunakan?',
      en: 'How is my data used?',
    },
    answer: {
      id: 'Data yang Anda isi di form hanya dipakai untuk membalas dan menindaklanjuti pesanan, tidak dijual atau dibagikan. Rinciannya ada di halaman Kebijakan Privasi.',
      en: 'The data you enter in the form is used only to reply to and follow up on your order. It is never sold or shared. Details are on the Privacy Policy page.',
    },
  },
];

export const getFaqs = () => faqs;
