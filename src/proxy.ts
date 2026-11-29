import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, isLocale, locales } from '@/i18n/config';

const LOCALE_COOKIE = 'NEXT_LOCALE';
const ONE_YEAR = 60 * 60 * 24 * 365;

/** Pilih bahasa awal dari cookie, lalu dari header Accept-Language (UC-07). */
function detectLocale(request: NextRequest): string {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const header = request.headers.get('accept-language') ?? '';
  const preferred = header
    .split(',')
    .map((part) => part.split(';')[0]?.trim().toLowerCase())
    .filter(Boolean);

  for (const tag of preferred) {
    const base = tag.split('-')[0];
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split('/')[1] ?? '';

  // Sudah berada di URL berbahasa: ingat pilihan pengguna.
  if (locales.includes(firstSegment as (typeof locales)[number])) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, {
        path: '/',
        maxAge: ONE_YEAR,
        sameSite: 'lax',
      });
    }
    return response;
  }

  // Selain itu arahkan ke versi berbahasa (termasuk "/").
  const locale = detectLocale(request);
  const target = `/${locale}${pathname === '/' ? '' : pathname}${search}`;
  const response = NextResponse.redirect(new URL(target, request.url));
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: '/',
    maxAge: ONE_YEAR,
    sameSite: 'lax',
  });
  return response;
}

export const config = {
  // Jangan ganggu API, aset Next.js, dan berkas ber-ekstensi (gambar, ikon, dll).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
