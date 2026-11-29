import { createClient } from '@supabase/supabase-js';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { Locale } from '@/i18n/config';

export type NewOrder = {
  name: string;
  contact: string;
  description: string;
  deadline: string | null;
  budget: number | null;
  locale: Locale;
  ethicsConsent: boolean;
  serviceSlug: string;
};

export type SavedOrder = {
  id: string;
  storage: 'supabase' | 'file';
};

const hasSupabase = () =>
  Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);

function supabaseClient() {
  return createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_SERVICE_ROLE_KEY as string,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

/**
 * Simpan pesanan (Keamanan 4.1 langkah 5).
 * Prioritas: Supabase (produksi) lalu berkas lokal (pengembangan).
 * Kunci service role hanya hidup di server.
 */
export async function saveOrder(order: NewOrder): Promise<SavedOrder> {
  if (hasSupabase()) {
    const supabase = supabaseClient();

    const { data: service, error: serviceError } = await supabase
      .from('services')
      .select('id')
      .eq('slug', order.serviceSlug)
      .eq('is_active', true)
      .maybeSingle();

    if (serviceError) throw serviceError;
    if (!service) throw new Error('Layanan tidak ditemukan atau tidak aktif.');

    const { data, error } = await supabase
      .from('orders')
      .insert({
        service_id: service.id,
        name: order.name,
        contact: order.contact,
        description: order.description,
        deadline: order.deadline,
        budget_idr: order.budget,
        locale: order.locale,
        ethics_consent: order.ethicsConsent,
        status: 'new',
        email_notified: false,
      })
      .select('id')
      .single();

    if (error) throw error;
    return { id: data.id as string, storage: 'supabase' };
  }

  // Cadangan pengembangan: tulis ke .data/orders.json (tidak masuk Git).
  // Di produksi tanpa Supabase, berkas tidak ditulis (filesystem Vercel hanya
  // baca-saja); pesanan tetap dikirim lewat notifikasi email bila aktif.
  if (process.env.NODE_ENV === 'production') {
    console.warn(
      '[orders] SUPABASE_URL belum diisi — pesanan tidak tersimpan di basis data.',
    );
    return { id: crypto.randomUUID(), storage: 'file' };
  }

  const dir = path.join(process.cwd(), '.data');
  const file = path.join(dir, 'orders.json');
  await fs.mkdir(dir, { recursive: true });

  let existing: unknown[] = [];
  try {
    const raw = await fs.readFile(file, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    // berkas belum ada — mulai dari array kosong
  }

  const record = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: 'new',
    email_notified: false,
    ...order,
  };

  existing.push(record);
  await fs.writeFile(file, JSON.stringify(existing, null, 2), 'utf8');

  return { id: record.id, storage: 'file' };
}

export async function markEmailNotified(id: string, storage: SavedOrder['storage']) {
  if (storage !== 'supabase' || !hasSupabase()) return;

  try {
    await supabaseClient()
      .from('orders')
      .update({ email_notified: true })
      .eq('id', id);
  } catch {
    // kegagalan penandaan tidak boleh menggagalkan pesanan (SRS UC-04 6a)
  }
}
