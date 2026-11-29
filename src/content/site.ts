/**
 * Sumber kebenaran tunggal untuk identitas, kontak, dan tautan sosial.
 * Ubah di sini saja — seluruh halaman mengambil nilai dari berkas ini.
 */

export const site = {
  name: 'Muhammad Farhan',
  nameFirst: 'Muhammad',
  nameLast: 'Farhan',
  role: {
    id: 'Pengembang web & mobile',
    en: 'Web & mobile developer',
  },
  tagline: {
    id: 'Web, mobile, dan pendampingan akademik',
    en: 'Web, mobile, and academic mentoring',
  },
  location: {
    id: 'Indonesia',
    en: 'Indonesia',
  },
  availability: {
    id: 'Menerima 3 proyek per bulan',
    en: 'Accepting 3 projects per month',
  },
  // Ganti dengan alamat surel aktif.
  email: 'farhanlsmblh@gmail.com',

    // Nomor WA dari env. Wajib diisi; tanpa fallback agar build gagal
  // kalau env lupa diisi di produksi.
  whatsapp: (() => {
    const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    if (!wa) {
      throw new Error(
        'NEXT_PUBLIC_WHATSAPP_NUMBER wajib diisi (format 62xxx, tanpa + atau spasi)',
      );
    }
    if (!/^62\d{8,15}$/.test(wa)) {
      throw new Error(
        `NEXT_PUBLIC_WHATSAPP_NUMBER tidak valid: "${wa}". Harus diawali 62 dan hanya angka.`,
      );
    }
    return wa;
  })(),

  socials: [
    { label: 'GitHub', href: 'https://github.com/farhan-csc' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-farhan-1a37ab38b' },
    { label: 'Instagram', href: 'https://www.instagram.com/farhan_csc?gwpx=eHA3d2RnNXNybjVq&utm_source=qr' },
  ],
} as const;

// URL situs dari env. Fallback localhost hanya untuk dev.
export const siteUrl = (() => {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (!url) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('NEXT_PUBLIC_SITE_URL wajib diisi di produksi');
    }
    return 'http://localhost:3000';
  }
  return url.replace(/\/$/, '');
})();
