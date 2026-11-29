import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServiceBySlug, serviceRequiresEthicsConsent } from '@/content/services';
import { hasErrors, normalizeBudget, validateOrder } from '@/lib/order';
import { checkRateLimit, pruneRateLimit } from '@/lib/rate-limit';
import { saveOrder, markEmailNotified } from '@/lib/orders-store';
import { notifyAdmin } from '@/lib/notify';
import { verifyTurnstile } from '@/lib/turnstile';

export const runtime = 'nodejs';

const bodySchema = z.object({
  name: z.string().max(200).default(''),
  contact: z.string().max(200).default(''),
  service: z.string().max(100).default(''),
  description: z.string().max(5000).default(''),
  deadline: z.string().max(20).default(''),
  budget: z.string().max(40).default(''),
  ethicsConsent: z.boolean().default(false),
  locale: z.enum(['id', 'en']).default('id'),
  // Kolom jebakan: manusia tidak akan mengisinya.
  website: z.string().max(200).default(''),
  turnstileToken: z.string().max(4096).optional(),
});

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return request.headers.get('x-real-ip') ?? 'unknown';
}

/** Tolak permintaan dari asal selain domain sendiri (Keamanan 4.6). */
function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // permintaan non-browser tanpa Origin

  const host = request.headers.get('host');
  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;

    const configured = process.env.NEXT_PUBLIC_SITE_URL;
    if (configured) {
      try {
        if (new URL(configured).host === originHost) return true;
      } catch {
        /* abaikan URL yang salah format */
      }
    }
    return false;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, code: 'forbidden' },
      { status: 403 },
    );
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return NextResponse.json(
      { ok: false, code: 'invalid' },
      { status: 415 },
    );
  }

  const ip = getClientIp(request);
  pruneRateLimit();
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, code: 'rate_limited' },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, code: 'invalid' }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, code: 'invalid' }, { status: 400 });
  }

  const body = parsed.data;

  // Honeypot terisi: bot. Balas sukses palsu tanpa menyimpan.
  if (body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const service = getServiceBySlug(body.service);
  if (!service || !service.active) {
    return NextResponse.json(
      { ok: false, code: 'validation', errors: { service: 'serviceRequired' } },
      { status: 400 },
    );
  }

  const requiresEthics = serviceRequiresEthicsConsent(service.slug);
  const errors = validateOrder(
    {
      name: body.name,
      contact: body.contact,
      service: body.service,
      description: body.description,
      deadline: body.deadline,
      budget: body.budget,
      ethicsConsent: body.ethicsConsent,
      locale: body.locale,
    },
    requiresEthics,
  );

  if (hasErrors(errors)) {
    return NextResponse.json(
      { ok: false, code: 'validation', errors },
      { status: 400 },
    );
  }

  const captcha = await verifyTurnstile(body.turnstileToken, ip);
  if (!captcha.ok) {
    return NextResponse.json(
      { ok: false, code: 'captcha' },
      { status: 400 },
    );
  }

  const budgetValue = normalizeBudget(body.budget);

  try {
    const saved = await saveOrder({
      name: body.name.trim(),
      contact: body.contact.trim(),
      description: body.description.trim(),
      deadline: body.deadline || null,
      budget: budgetValue ? Number(budgetValue) : null,
      locale: body.locale,
      ethicsConsent: body.ethicsConsent,
      serviceSlug: service.slug,
    });

    const notified = await notifyAdmin(
      {
        name: body.name.trim(),
        contact: body.contact.trim(),
        description: body.description.trim(),
        deadline: body.deadline || null,
        budget: budgetValue ? Number(budgetValue) : null,
        locale: body.locale,
        ethicsConsent: body.ethicsConsent,
        serviceSlug: service.slug,
      },
      saved.id,
    );

    if (notified) await markEmailNotified(saved.id, saved.storage);

    return NextResponse.json({ ok: true });
  } catch (error) {
    // Jangan bocorkan detail internal ke klien (Keamanan 4.1 langkah 7).
    console.error('[orders] gagal menyimpan pesanan:', error);
    return NextResponse.json({ ok: false, code: 'server' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json(
    { ok: false, code: 'method_not_allowed' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}
