# Website Portofolio & Jasa — Muhammad Farhan

Situs portofolio satu orang yang sekaligus menjadi etalase jasa: pengembangan web/mobile dan
pendampingan akademik. Dibangun dengan **Next.js 16 (App Router)**, **Tailwind CSS 4**,
**TypeScript**, dan **Supabase** sebagai basis data opsional. Semua halaman dirender statis
kecuali endpoint pemesanan.

- Dua bahasa: **Indonesia** (`/id`) dan **Inggris** (`/en`), pilihan diingat lewat cookie.
- Delapan halaman: Beranda, Tentang, Proyek, Detail Proyek, Layanan, Kontak, Kebijakan Privasi, 404.
- Mobile-first dari 360 px, target Lighthouse ≥ 90, kontras WCAG AA, hormat pada
  `prefers-reduced-motion`.
- Form pesanan divalidasi di klien **dan** server, dengan honeypot, pembatasan laju,
  captcha opsional, dan notifikasi email.

---

## 1. Menjalankan secara lokal

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Buka <http://localhost:3000> — pengalihan otomatis ke `/id` atau `/en` mengikuti cookie
`NEXT_LOCALE`, lalu `Accept-Language` peramban, lalu bahasa Indonesia sebagai cadangan.

Perintah lain:

| Perintah            | Kegunaan                                     |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Server pengembangan                          |
| `npm run build`     | Build produksi (sekaligus cek tipe)          |
| `npm start`         | Menjalankan hasil build                      |
| `npm run typecheck` | Pemeriksaan tipe tanpa build                 |

---

## 2. Variabel lingkungan

Semua opsional untuk pengembangan. Tanpa nilai apa pun situs tetap berjalan; pesanan hanya
dicatat ke berkas lokal.

| Variabel                        | Wajib | Keterangan                                                                 |
| ------------------------------- | ----- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | Produksi | URL kanonis, dipakai metadata, sitemap, dan Open Graph.                 |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`   | Produksi | Nomor tujuan, format internasional tanpa `+`/spasi (`6281234567890`).   |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`| Opsional | Site key Cloudflare Turnstile. Kosong = widget tidak tampil.             |
| `TURNSTILE_SECRET_KEY`          | Opsional | Secret key Turnstile, hanya di server.                                   |
| `SUPABASE_URL`                  | Opsional | URL proyek Supabase.                                                     |
| `SUPABASE_SERVICE_ROLE_KEY`     | Opsional | Service role key, **hanya server**. Jangan beri prefiks `NEXT_PUBLIC_`.  |
| `RESEND_API_KEY`                | Opsional | Kunci Resend untuk notifikasi email pesanan baru.                        |
| `ORDER_NOTIFICATION_EMAIL`      | Opsional | Alamat admin penerima notifikasi.                                        |
| `ORDER_NOTIFICATION_FROM`       | Opsional | Pengirim, mis. `Portofolio <onboarding@resend.dev>`.                      |

### Perilaku penyimpanan pesanan

1. Bila `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` terisi → simpan ke tabel `orders`.
2. Bila tidak, dan `NODE_ENV !== 'production'` → simpan ke `.data/orders.json`
   (sudah di-`.gitignore`).
3. Bila tidak, dan produksi → pesanan hanya dicatat di log server.

Dengan begitu pratinjau lokal tetap bisa menguji form tanpa menyiapkan basis data.

---

## 3. Struktur proyek

```
src/
  app/
    [locale]/
      layout.tsx           # <html lang>, font, header/footer, metadata
      page.tsx             # Beranda
      about/               # Tentang
      projects/            # Daftar proyek + [slug] detail
      services/            # Layanan, proses, FAQ, form pesanan
      contact/             # Kontak + form pesanan
      privacy/             # Kebijakan Privasi
      not-found.tsx        # 404 sadar-bahasa
    api/orders/route.ts    # POST pesanan (validasi server)
    globals.css            # Token desain + komponen (Tailwind @theme)
    sitemap.ts, robots.ts
  components/              # Header, Footer, kartu, form, ikon
  content/                 # Sumber kebenaran konten (TS)
  i18n/                    # config, kamus ID/EN, helper
  lib/                     # validasi pesanan, rate limit, Supabase, email, SEO
supabase/schema.sql        # Skema ERD + RLS + data contoh
scripts/generate-assets.py # Pembuat gambar SVG placeholder
```

### Mengubah konten

Konten tidak disimpan di basis data untuk rilis pertama. Semua ada di `src/content/`:

| Berkas          | Isi                                                                 |
| --------------- | ------------------------------------------------------------------- |
| `site.ts`       | Nama, peran, surel, WhatsApp, tautan sosial, URL situs.             |
| `projects.ts`   | Daftar proyek: judul, ringkasan, deskripsi, teknologi, gambar.      |
| `services.ts`   | Kategori, layanan, harga mulai, estimasi hari.                      |
| `faqs.ts`       | Testimoni dan pertanyaan umum.                                      |
| `about.ts`      | Narasi tentang, keahlian, pendidikan, pengalaman, prinsip.          |
| `types.ts`      | Tipe bersama + pembuat tautan WhatsApp.                             |

Gambar proyek dan potret adalah SVG abstrak yang dibuat oleh
`scripts/generate-assets.py`; kartu sosial `public/og.png` dibuat oleh
`scripts/generate-og.py`. Keduanya hanya placeholder — ganti dengan gambar asli
bila sudah tersedia.

Teks antarmuka (label tombol, judul bagian, pesan galat) ada di
`src/i18n/dictionaries.ts`. Tipe `Dictionary` memaksa kedua bahasa memiliki kunci yang sama —
menambah kunci di satu bahasa akan langsung memunculkan galat tipe.

Setelah mengubah konten, jalankan `npm run build` untuk memastikan semua halaman statis
terbentuk ulang.

---

## 4. Basis data (Supabase)

Rilis pertama tidak memerlukan Supabase. Untuk mengaktifkannya:

1. Buat proyek di <https://supabase.com>.
2. Buka **SQL Editor**, tempel isi `supabase/schema.sql`, lalu jalankan.
   Skema membuat 7 tabel (`service_categories`, `services`, `projects`, `project_images`,
   `testimonials`, `faqs`, `orders`), enum, indeks, trigger `updated_at`, dan **Row Level
   Security**: pengunjung anonim hanya dapat membaca konten yang tampil, sedangkan tabel
   `orders` tidak memiliki policy sehingga hanya dapat diakses service role dari server.
3. Salin **Project URL** dan **service_role key** ke `.env.local`.
4. Pastikan `slug` layanan di tabel `services` sama dengan `slug` di
   `src/content/services.ts` — API memvalidasi slug terhadap berkas itu.

Data contoh pada skrip hanya mengisi sebagian layanan; lengkapi sisanya bila ingin
memindahkan seluruh konten ke basis data.

---

## 5. Form pesanan

Alur: klien memvalidasi → `POST /api/orders` → server memvalidasi ulang → honeypot →
captcha (bila aktif) → pembatasan laju → simpan → notifikasi email.

Aturan validasi (sama di klien dan server, lihat `src/lib/order.ts`):

- Nama 2–80 karakter.
- Kontak berupa nomor WhatsApp yang masuk akal atau alamat email valid.
- Layanan wajib dipilih dan harus ada di daftar layanan aktif.
- Deskripsi 20–2000 karakter.
- Tenggat tidak boleh di masa lalu (opsional).
- Anggaran ≥ 0 (opsional).
- Persetujuan etika **wajib** untuk layanan akademik.

Respons API: `{ ok: true }` atau `{ ok: false, code, errors? }` dengan `code` salah satu dari
`validation`, `captcha`, `rate_limited`, `server`, `invalid`, `forbidden`.

### Membatasi laju

`src/lib/rate-limit.ts` menyimpan penghitung di memori proses. Ini cukup untuk satu instans,
tetapi pada Vercel dengan beberapa instans gunakan penyimpanan bersama (mis. tabel Supabase
atau Upstash Redis) agar batasnya konsisten.

### Captcha

Isi kedua kunci Turnstile untuk menampilkan widget. Bila site key kosong, widget tidak
dimuat dan server melewati pemeriksaan captcha — cocok untuk pengembangan, **jangan** untuk
produksi terbuka.

---

## 6. Bahasa dan SEO

- `src/i18n/config.ts` — daftar locale, locale default, tipe `Locale`.
- `src/proxy.ts` — pengalihan locale, penulisan cookie `NEXT_LOCALE` (dulu bernama
  `middleware.ts`; Next 16 memakai konvensi `proxy`).
- `src/i18n/dictionaries.ts` — kamus lengkap + `localize()` dan `interpolate()`.
- `src/lib/seo.ts` — `pageMetadata()` memasang judul, deskripsi, canonical, `hreflang`
  `id`/`en`/`x-default`, dan kartu sosial; `personJsonLd()` untuk data terstruktur.

`sitemap.xml` dan `robots.txt` dibuat dari `src/app/sitemap.ts` dan `src/app/robots.ts`
memakai `NEXT_PUBLIC_SITE_URL`. `/api/` sengaja dilarang untuk perayap.

---

## 7. Keamanan

- Header keamanan dan CSP diatur di `next.config.ts`.
- Tidak ada kunci rahasia di komponen klien; hanya `NEXT_PUBLIC_*` yang ikut ke peramban.
- `.env.local` dan `.data/` di-`.gitignore`.
- Honeypot `website` tersembunyi dari pembaca layar dan pengguna, tetap terlihat oleh bot.
- Semua masukan pengguna divalidasi ulang di server sebelum disimpan atau dikirim.
- RLS aktif pada seluruh tabel; `orders` hanya dapat ditulis lewat service role.

Sebelum produksi, tinjau ulang CSP bila menambah domain eksternal (mis. Turnstile, Resend,
atau penyimpanan gambar).

---

## 8. Aksesibilitas dan performa

- Struktur judul berurutan, `lang` sesuai locale, tautan "lewati ke konten".
- Fokus terlihat jelas (`:focus-visible`), target sentuh ≥ 44 px.
- Semua gambar memiliki teks alternatif; gambar dekoratif diberi `aria-hidden`.
- Animasi dimatikan otomatis saat `prefers-reduced-motion: reduce`. Potret hero yang
  muncul berkala menjadi statis (tanpa animasi) pada pengaturan tersebut.
- Sampul proyek berupa SVG abstrak dari palet tema; satu-satunya gambar raster adalah potret
  hero (WebP ±46 KB, sudah dipotong latarnya) yang dimuat dengan `loading="eager"`.
- Font dimuat lewat `next/font` sehingga tidak ada permintaan ke pihak ketiga saat render.

### Hasil verifikasi terakhir

- `npm run build` bersih: 29 halaman statis + `/api/orders` dinamis, TypeScript tanpa galat.
- Lighthouse (mobile, Chrome headless): **Accessibility 100, Best Practices 100, SEO 100**.
  Performance 75–88 pada mesin uji ini; React/Next runtime mendominasi Total Blocking Time.
  Jalankan ulang di Vercel atau PageSpeed Insights sebelum tayang — angka di mesin lokal
  yang lambat tidak mewakili pengguna akhir.
- `/` mengembalikan 307 ke `/id` atau `/en` sesuai cookie/bahasa peramban; pilihan bahasa
  diingat lewat cookie `NEXT_LOCALE`.
- Alamat tak dikenal (mis. `/id/tidak-ada`) mengembalikan status 404 dengan tata letak situs.
- Form pesanan: validasi klien + server, persetujuan etika akademik, honeypot, dan rate limit
  teruji. Di mode pengembangan pesanan tersimpan ke `.data/orders.json`.
- Header keamanan (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, Referrer Policy,
  Permissions Policy) terkirim pada respons produksi.

---

## 9. Deploy ke Vercel

1. Dorong repositori ke GitHub.
2. Impor proyek di Vercel. Framework terdeteksi otomatis (Next.js).
3. Isi variabel lingkungan produksi: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`,
   lalu opsional Supabase, Turnstile, dan Resend.
4. Deploy, lalu periksa:
   - `/id` dan `/en` memuat tanpa galat.
   - Pengalihan `/` menghormati cookie dan bahasa peramban.
   - Form pesanan mengembalikan pesan sukses dan baris baru muncul di tabel `orders`.
   - `sitemap.xml` dan `robots.txt` memakai domain produksi.
   - Lighthouse (mobile) ≥ 90 untuk Performance, Accessibility, Best Practices, SEO.

---

## 10. Yang perlu diganti sebelum tayang

Nilai berikut masih berupa contoh dan **wajib** diperbarui:

- `site.email` di `src/content/site.ts` → alamat surel aktif.
- `site.socials` → tautan GitHub, LinkedIn, Instagram yang benar.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` → nomor WhatsApp sebenarnya.
- `NEXT_PUBLIC_SITE_URL` → domain final.
- Sampul proyek dan potret di `public/images/` → gambar asli bila sudah tersedia
  (jalankan ulang `scripts/generate-assets.py` hanya untuk placeholder).
- `public/og.png` → kartu sosial 1200×630; buat ulang dengan
  `python scripts/generate-og.py` setelah nama atau peran berubah.
- `public/images/hero-portrait.webp` → foto portrait asli untuk hero. Cukup ganti
  berkasnya dengan PNG/WebP berlatar transparan, atau jalankan
  `python scripts/cutout-hero-portrait.py foto-anda.jpg` untuk memotong latar
  otomatis (foto asli sebaiknya berlatar polos/terang). Di layar `lg` ke atas potret
  tampil besar dan menutup sebagian judul; di ponsel/tablet ukurannya mengecil
  (`46vw`, maksimal 210 px) dan bagian badan dilebur dengan mask agar tidak
  menabrak tagline. Foto contoh saat ini berasal dari Unsplash dan hanya placeholder.
- Isi `projects.ts`, `about.ts`, dan `faqs.ts` → data yang benar-benar terjadi.

---

## 11. Catatan etika layanan akademik

Layanan akademik di situs ini dibingkai sebagai **pendampingan, penyuntingan, pembuatan
template, dan bimbingan materi** — bukan jasa pembuatan tugas atau joki. Form pesanan
mewajibkan centang persetujuan etika untuk kategori ini, dan halaman Layanan memuat
penjelasan batasannya secara terbuka.
