import { notFound } from 'next/navigation';

/**
 * Menangkap alamat yang tidak dikenal di dalam sebuah bahasa, misalnya
 * /id/halaman-yang-tidak-ada, agar 404 memakai tata letak situs dan tetap
 * menampilkan navigasi (Sitemap 10). Tanpa berkas ini Next memakai 404 bawaan
 * yang tidak bergaya.
 */
export const dynamicParams = true;

export default function CatchAllPage() {
  notFound();
}
