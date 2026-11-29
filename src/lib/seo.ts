import type { Metadata } from 'next';
import type { Locale } from '@/i18n/config';
import { site, siteUrl } from '@/content/site';

type PageMetaInput = {
  locale: Locale;
  /** Path tanpa prefiks bahasa, contoh: "/projects" atau "/". */
  path: string;
  title: string;
  description: string;
  /** Tipe halaman untuk Open Graph. */
  type?: 'website' | 'article';
  noIndex?: boolean;
};

/**
 * Metadata per halaman dengan canonical dan hreflang untuk /id dan /en (NFR-03).
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  type = 'website',
  noIndex = false,
}: PageMetaInput): Metadata {
  const suffix = path === '/' ? '' : path;
  const canonical = `/${locale}${suffix}`;
  const idUrl = `/id${suffix}`;
  const enUrl = `/en${suffix}`;
  const ogImage = {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: `${site.name} — ${title}`,
  };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'id-ID': idUrl,
        'en-US': enUrl,
        'x-default': idUrl,
      },
    },
    openGraph: {
      type,
      siteName: site.name,
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: locale === 'id' ? 'en_US' : 'id_ID',
      url: canonical,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og.png'],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Data terstruktur dasar untuk mesin pencari. */
export function personJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: `${siteUrl}/${locale}`,
    jobTitle: site.role[locale],
    email: `mailto:${site.email}`,
    sameAs: site.socials.map((social) => social.href),
    knowsAbout: [
      'Web development',
      'Mobile development',
      'Next.js',
      'React',
      'TypeScript',
    ],
  };
}
