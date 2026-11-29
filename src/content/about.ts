import type { Localized } from './types';

export const about = {
  intro: [
    {
      id: 'Saya Muhammad Farhan, pengembang web dan mobile yang juga mendampingi mahasiswa mengerjakan laporan dan tugas kampus. Saya suka pekerjaan yang jelas hasilnya: situs yang cepat, aplikasi yang dipakai setiap hari, dan penjelasan yang membuat orang paham.',
      en: 'I am Muhammad Farhan, a web and mobile developer who also mentors students on reports and coursework. I like work with a clear result: fast sites, apps people use every day, and explanations that make things click.',
    },
    {
      id: 'Saya mulai dari pertanyaan sederhana: masalah apa yang sebenarnya ingin diselesaikan? Dari situ saya memilih teknologi yang paling kecil dan paling cukup, bukan yang paling ramai dibicarakan.',
      en: 'I start with a simple question: what problem are we actually solving? From there I pick the smallest sufficient technology, not the one with the loudest hype.',
    },
    {
      id: 'Di luar pekerjaan, saya menulis catatan tentang hal-hal teknis yang sering salah dipahami, dan sesekali membantu teman merapikan dokumen. Saya percaya pekerjaan yang baik selalu bisa dijelaskan dengan bahasa yang sederhana.',
      en: 'Outside work, I write notes on technical things that are often misunderstood, and occasionally help friends tidy up documents. I believe good work can always be explained in plain language.',
    },
  ] satisfies Localized[],
  skills: [
    {
      group: { id: 'Frontend', en: 'Frontend' },
      items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'HTML & CSS'],
    },
    {
      group: { id: 'Backend & data', en: 'Backend & data' },
      items: ['Node.js', 'PostgreSQL', 'Supabase', 'Prisma', 'REST API'],
    },
    {
      group: { id: 'Mobile', en: 'Mobile' },
      items: ['React Native', 'Expo', 'SQLite'],
    },
    {
      group: { id: 'Pendampingan', en: 'Mentoring' },
      items: [
        'Penyuntingan akademik',
        'Template dokumen',
        'Bimbingan pemrograman',
        'Basis data dasar',
      ],
    },
  ],
  education: [
    {
      period: '2021 — 2025',
      title: {
        id: 'S1 Teknik Informatika',
        en: 'BSc in Informatics Engineering',
      },
      place: {
        id: 'Universitas di Indonesia',
        en: 'University in Indonesia',
      },
      note: {
        id: 'Fokus pada rekayasa perangkat lunak dan basis data.',
        en: 'Focused on software engineering and databases.',
      },
    },
  ],
  experience: [
    {
      period: '2024 — sekarang',
      title: { id: 'Pengembang Lepas', en: 'Freelance Developer' },
      place: { id: 'UMKM & mahasiswa', en: 'Small businesses & students' },
      note: {
        id: 'Membangun situs, aplikasi, dan sistem pencatatan; mendampingi penulisan laporan.',
        en: 'Building sites, apps, and record systems; mentoring report writing.',
      },
    },
    {
      period: '2023 — 2024',
      title: { id: 'Asisten Praktikum', en: 'Teaching Assistant' },
      place: { id: 'Laboratorium kampus', en: 'Campus laboratory' },
      note: {
        id: 'Membimbing mahasiswa pada praktikum pemrograman dan basis data.',
        en: 'Guided students through programming and database labs.',
      },
    },
    {
      period: '2022 — 2023',
      title: { id: 'Anggota Tim Proyek Kampus', en: 'Campus Project Team Member' },
      place: { id: 'Proyek aplikasi internal', en: 'Internal app project' },
      note: {
        id: 'Mengerjakan antarmuka dan integrasi API untuk aplikasi organisasi.',
        en: 'Built interfaces and API integrations for an organisation app.',
      },
    },
  ],
};

export const principles = [
  {
    title: { id: 'Jelas sebelum cepat', en: 'Clarity before speed' },
    body: {
      id: 'Ruang lingkup, harga, dan tenggat ditulis sebelum pekerjaan dimulai, supaya tidak ada kejutan di tengah jalan.',
      en: 'Scope, price, and deadline are written down before work begins, so there are no surprises halfway through.',
    },
  },
  {
    title: { id: 'Kecil tapi selesai', en: 'Small but finished' },
    body: {
      id: 'Lebih baik satu fitur yang benar-benar selesai daripada lima fitur yang setengah jadi.',
      en: 'One feature that truly works beats five that are half done.',
    },
  },
  {
    title: { id: 'Bisa dirawat', en: 'Maintainable' },
    body: {
      id: 'Kode dan konten disusun agar Anda atau pengembang berikutnya bisa melanjutkannya tanpa menebak.',
      en: 'Code and content are organised so you or the next developer can continue without guessing.',
    },
  },
] satisfies { title: Localized; body: Localized }[];
