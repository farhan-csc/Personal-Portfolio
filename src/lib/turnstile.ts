/**
 * Verifikasi Cloudflare Turnstile (Keamanan 4.1 langkah 2).
 * Bila kunci rahasia belum diisi, verifikasi dilewati agar pengembangan
 * tetap berjalan. Di produksi, isi TURNSTILE_SECRET_KEY.
 */
export async function verifyTurnstile(
  token: string | undefined,
  remoteIp?: string,
): Promise<{ ok: boolean; skipped: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };

  if (!token) return { ok: false, skipped: false };

  try {
    const body = new URLSearchParams();
    body.append('secret', secret);
    body.append('response', token);
    if (remoteIp) body.append('remoteip', remoteIp);

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      { method: 'POST', body, cache: 'no-store' },
    );

    if (!response.ok) return { ok: false, skipped: false };
    const data = (await response.json()) as { success?: boolean };
    return { ok: Boolean(data.success), skipped: false };
  } catch {
    return { ok: false, skipped: false };
  }
}
