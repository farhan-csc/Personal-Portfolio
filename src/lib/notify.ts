import type { NewOrder } from './orders-store';

/**
 * Notifikasi email ke Admin (Keamanan T-09).
 * Templat tetap, hanya dikirim ke alamat Admin, isi pengguna masuk di badan
 * pesan sebagai teks biasa (bukan HTML) agar tidak bisa menyisipkan markup.
 */
export async function notifyAdmin(
  order: NewOrder,
  orderId: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ORDER_NOTIFICATION_EMAIL;
  if (!apiKey || !to) return false;

  const from =
    process.env.ORDER_NOTIFICATION_FROM ?? 'Portofolio <onboarding@resend.dev>';

  const lines = [
    'Pesanan baru dari website portofolio.',
    '',
    `ID: ${orderId}`,
    `Nama: ${order.name}`,
    `Kontak: ${order.contact}`,
    `Layanan: ${order.serviceSlug}`,
    `Tenggat: ${order.deadline ?? '-'}`,
    `Anggaran: ${order.budget ?? '-'}`,
    `Bahasa: ${order.locale}`,
    `Persetujuan etika: ${order.ethicsConsent ? 'ya' : 'tidak'}`,
    '',
    'Kebutuhan:',
    order.description,
  ];

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Pesanan baru: ${order.name}`,
        text: lines.join('\n'),
      }),
      cache: 'no-store',
    });

    return response.ok;
  } catch {
    return false;
  }
}
