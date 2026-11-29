import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata, personJsonLd } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import { ServiceSummary } from '@/components/home/ServiceSummary';
import { CtaSection } from '@/components/home/CtaSection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Testimonials } from '@/components/services/Testimonials';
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
    path: '/',
    title: dict.meta.home.title,
    description: dict.meta.home.description,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(locale as Locale)),
        }}
      />

      <Hero locale={locale as Locale} dict={dict} />

      <section className="section-sm">
        <div className="container-page">
          <SectionHeading
            kicker={dict.home.servicesKicker}
            title={dict.home.servicesTitle}
            body={dict.home.servicesBody}
            action={
              <Link
                href={`/${locale}/services`}
                className="btn btn-outline"
              >
                {dict.common.readMore}
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="mt-10 lg:mt-12">
            <ServiceSummary locale={locale as Locale} dict={dict} />
          </div>
        </div>
      </section>

      <Testimonials locale={locale as Locale} dict={dict} variant="band" />

      <CtaSection locale={locale as Locale} dict={dict} />
    </>
  );
}
