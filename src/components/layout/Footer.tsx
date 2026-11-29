import Link from 'next/link';
import { site } from '@/content/site';
import { whatsappLink } from '@/content/types';
import type { Locale } from '@/i18n/config';
import { localeLabels } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ArrowUp, socialIcons } from '@/components/ui/icons';

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  const pages = [
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="bg-bg">
      <div className="container-page">
        <div className="hairline grid gap-10 pt-12 md:grid-cols-[1.5fr_1fr_1fr] lg:pt-16">
          <div>
            <p className="label flex items-center gap-2 text-muted">
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full bg-success"
              />
              {dict.footer.availability}
            </p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed">
              {dict.footer.tagline}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-4 inline-block text-[15px]"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label={dict.footer.navTitle}>
            <h2 className="label text-muted">{dict.footer.navTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="text-[15px] transition-colors hover:text-primary"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label text-muted">{dict.footer.socialTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {site.socials.map((social) => {
                const Icon =
                  socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-[15px] transition-colors hover:text-primary"
                    >
                      {Icon ? <Icon className="h-4 w-4" /> : null}
                      {social.label}
                      <span className="sr-only">({dict.common.external})</span>
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={whatsappLink(dict.wa.generic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[15px] transition-colors hover:text-primary"
                >
                  {dict.common.whatsapp}
                  <span className="sr-only">({dict.common.external})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 overflow-hidden pb-2 lg:mt-20">
          <p className="display display-tight text-[clamp(1.9rem,11vw,9.5rem)] uppercase">
            <span className="block sm:inline">{site.nameFirst}</span>{' '}
            <span className="block sm:inline">{site.nameLast}</span>
          </p>
        </div>
      </div>

      <div className="container-page">
        <div className="hairline flex flex-col gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {dict.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href={`/${locale}/privacy`}
              className="transition-colors hover:text-ink"
            >
              {dict.footer.privacy}
            </Link>

            <div className="flex items-center gap-1.5">
              <Link
                href="/id"
                aria-label="ID — Bahasa Indonesia"
                className={
                  locale === 'id' ? 'text-ink' : 'hover:text-ink'
                }
              >
                {localeLabels.id}
              </Link>
              <span aria-hidden>/</span>
              <Link
                href="/en"
                aria-label="EN — English"
                className={
                  locale === 'en' ? 'text-ink' : 'hover:text-ink'
                }
              >
                {localeLabels.en}
              </Link>
            </div>

            <span className="hidden sm:inline">{dict.footer.builtWith}</span>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              {dict.footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
