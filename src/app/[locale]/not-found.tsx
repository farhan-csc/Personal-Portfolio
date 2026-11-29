'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDictionary } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { ArrowRight } from '@/components/ui/icons';

export default function LocaleNotFound() {
  const pathname = usePathname() ?? '';
  const locale: Locale = pathname.startsWith('/en') ? 'en' : 'id';
  const dict = getDictionary(locale);

  return (
    <section className="flex min-h-[70vh] items-center py-16">
      <div className="container-page">
        <p className="display text-[clamp(4rem,18vw,12rem)] leading-none text-primary">
          404
        </p>
        <h1 className="display mt-2 max-w-2xl text-[clamp(1.8rem,5vw,3.2rem)]">
          {dict.notFound.title}
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
          {dict.notFound.body}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}`} className="btn btn-primary btn-lg">
            {dict.notFound.home}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/${locale}/projects`}
            className="btn btn-outline btn-lg"
          >
            {dict.notFound.projects}
          </Link>
        </div>
      </div>
    </section>
  );
}
