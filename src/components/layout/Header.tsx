'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { localeLabels, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { site } from '@/content/site';
import { CloseIcon, MenuIcon } from '@/components/ui/icons';

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const rest = pathname.replace(/^\/(id|en)(?=\/|$)/, '');
  const idHref = `/id${rest || ''}`;
  const enHref = `/en${rest || ''}`;

  const items = [
    { key: 'projects', href: `/${locale}/projects`, label: dict.nav.projects },
    { key: 'services', href: `/${locale}/services`, label: dict.nav.services },
    { key: 'about', href: `/${locale}/about`, label: dict.nav.about },
    { key: 'contact', href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const isActive = (key: string) =>
    rest === `/${key}` || rest.startsWith(`/${key}/`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link
          href={`/${locale}`}
          className="label shrink-0 font-semibold"
          aria-label={`${site.name} — ${locale === 'id' ? 'beranda' : 'home'}`}
        >
          {site.name}
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label={dict.nav.menu}
        >
          {items.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive(item.key) ? 'page' : undefined}
              className={`text-[15px] transition-colors hover:text-primary ${
                isActive(item.key) ? 'text-ink' : 'text-ink/80'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] sm:text-[13px]">
            <Link
              href={idHref}
              aria-current={locale === 'id' ? 'true' : undefined}
              aria-label="ID — Bahasa Indonesia"
              className={locale === 'id' ? 'text-ink' : 'text-muted hover:text-ink'}
            >
              {localeLabels.id}
            </Link>
            <span aria-hidden className="text-muted/50">
              /
            </span>
            <Link
              href={enHref}
              aria-current={locale === 'en' ? 'true' : undefined}
              aria-label="EN — English"
              className={locale === 'en' ? 'text-ink' : 'text-muted hover:text-ink'}
            >
              {localeLabels.en}
            </Link>
          </div>

          <Link
            href={`/${locale}/services#pesan`}
            className="btn btn-primary hidden sm:inline-flex"
          >
            {dict.nav.order}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={dict.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-bg lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.menu}
          className="reveal-fade fixed inset-0 z-[70] overflow-y-auto bg-bg lg:hidden"
        >
          <div className="container-page flex h-16 items-center justify-between">
            <span className="label font-semibold">{site.name}</span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.nav.closeMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-bg"
            >
              <CloseIcon />
            </button>
          </div>

          <nav
            className="container-page mt-8 flex flex-col"
            aria-label={dict.nav.menu}
          >
            {items.map((item, index) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="heading flex items-baseline justify-between border-b border-ink/15 py-4 text-[clamp(1.75rem,9vw,2.5rem)]"
              >
                <span>{item.label}</span>
                <span className="label text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </nav>

          <div className="container-page mt-8 flex flex-col gap-5 pb-12">
            <Link
              href={`/${locale}/services#pesan`}
              onClick={() => setOpen(false)}
              className="btn btn-primary btn-lg w-full"
            >
              {dict.common.orderService}
            </Link>

            <div className="flex items-center gap-2">
              <span className="label text-muted">{dict.nav.language}</span>
              <Link
                href={idHref}
                onClick={() => setOpen(false)}
                className={`label rounded-full border px-3 py-1 ${
                  locale === 'id'
                    ? 'border-ink bg-ink text-bg'
                    : 'border-ink/30 text-ink'
                }`}
              >
                {localeLabels.id}
              </Link>
              <Link
                href={enHref}
                onClick={() => setOpen(false)}
                className={`label rounded-full border px-3 py-1 ${
                  locale === 'en'
                    ? 'border-ink bg-ink text-bg'
                    : 'border-ink/30 text-ink'
                }`}
              >
                {localeLabels.en}
              </Link>
            </div>

            <p className="text-sm text-muted">{dict.footer.tagline}</p>
          </div>
        </div>
      )}
    </>
  );
}
