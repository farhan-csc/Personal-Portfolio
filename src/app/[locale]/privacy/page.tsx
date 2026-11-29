import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { ArrowRight } from '@/components/ui/icons';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return pageMetadata({
    locale,
    path: '/privacy',
    title: dict.meta.privacy.title,
    description: dict.meta.privacy.description,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  return (
    <>
      <PageHeader
        kicker={dict.privacy.kicker}
        title={dict.privacy.title}
        body={dict.privacy.updated}
      />

      <section className="pb-20 lg:pb-32">
        <div className="container-page grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
          <aside className="h-fit lg:sticky lg:top-28">
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              {dict.privacy.intro}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="btn btn-outline mt-6"
            >
              {dict.nav.contact}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>

          <div className="space-y-10">
            {dict.privacy.sections.map((section, index) => (
              <article key={section.heading}>
                <p className="label text-muted">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="heading mt-2 text-[clamp(1.15rem,2.2vw,1.45rem)]">
                  {section.heading}
                </h2>
                <p className="prose-read mt-2 text-[15px] leading-relaxed text-muted">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
