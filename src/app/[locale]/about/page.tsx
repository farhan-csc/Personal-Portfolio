import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, localize } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import { about, principles } from '@/content/about';
import { site } from '@/content/site';
import { whatsappLink } from '@/content/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaSection } from '@/components/home/CtaSection';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/icons';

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
    path: '/about',
    title: dict.meta.about.title,
    description: dict.meta.about.description,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  return (
    <>
      <section className="pb-16 pt-8 lg:pb-24 lg:pt-12">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <div className="overflow-hidden rounded-card border border-ink/10 bg-surface shadow-soft">
              <img
                src="/images/farhan-portrait.webp"
                alt={dict.about.photoAlt}
                className="aspect-[4/5] w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.1em] text-muted">
              <span>{site.location[locale as Locale]}</span>
              <span className="text-right">
                {site.availability[locale as Locale]}
              </span>
            </div>
          </div>

          <div>
            <p className="label text-muted">{dict.about.kicker}</p>
            <h1 className="heading mt-3 max-w-2xl text-[clamp(1.9rem,4.6vw,3.3rem)]">
              {dict.about.title}
            </h1>

            <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted lg:text-base">
              {about.intro.map((paragraph) => (
                <p key={paragraph.id.slice(0, 32)}>
                  {localize(locale as Locale, paragraph)}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/${locale}/contact`}
                className="btn btn-primary"
              >
                {dict.nav.contact}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(dict.wa.generic)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {dict.common.whatsapp}
                <span className="sr-only">({dict.common.external})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading
            kicker={dict.about.kicker}
            title={dict.about.skillsTitle}
            body={dict.about.skillsBody}
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.skills.map((group) => (
              <div
                key={group.group.id}
                className="rounded-card border border-ink/10 bg-surface p-5"
              >
                <h3 className="label text-muted">
                  {localize(locale as Locale, group.group)}
                </h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="h-1 w-1 shrink-0 rounded-full bg-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="heading text-[clamp(1.6rem,3.4vw,2.4rem)]">
              {dict.about.educationTitle}
            </h2>
            <ol className="mt-8 space-y-8 border-l border-ink/15 pl-6">
              {about.education.map((item) => (
                <li key={item.period} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary"
                  />
                  <p className="label text-muted">{item.period}</p>
                  <h3 className="mt-1.5 text-lg font-semibold">
                    {localize(locale as Locale, item.title)}
                  </h3>
                  <p className="text-sm text-muted">
                    {localize(locale as Locale, item.place)}
                  </p>
                  <p className="mt-1.5 text-sm text-muted">
                    {localize(locale as Locale, item.note)}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="heading text-[clamp(1.6rem,3.4vw,2.4rem)]">
              {dict.about.experienceTitle}
            </h2>
            <ol className="mt-8 space-y-8 border-l border-ink/15 pl-6">
              {about.experience.map((item) => (
                <li key={item.period} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-ink"
                  />
                  <p className="label text-muted">{item.period}</p>
                  <h3 className="mt-1.5 text-lg font-semibold">
                    {localize(locale as Locale, item.title)}
                  </h3>
                  <p className="text-sm text-muted">
                    {localize(locale as Locale, item.place)}
                  </p>
                  <p className="mt-1.5 text-sm text-muted">
                    {localize(locale as Locale, item.note)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-16 lg:py-24">
        <div className="container-page">
          <h2 className="heading text-[clamp(1.6rem,3.4vw,2.4rem)]">
            {dict.about.principlesTitle}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {principles.map((principle, index) => (
              <article
                key={principle.title.id}
                className={`rounded-card p-6 ${
                  index === 1
                    ? 'bg-primary text-on-primary'
                    : 'border border-ink/10 bg-surface'
                }`}
              >
                <p
                  className={`label ${
                    index === 1 ? 'text-on-primary' : 'text-muted'
                  }`}
                >
                  0{index + 1}
                </p>
                <h3 className="heading mt-3 text-xl">
                  {localize(locale as Locale, principle.title)}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    index === 1 ? 'text-on-primary' : 'text-muted'
                  }`}
                >
                  {localize(locale as Locale, principle.body)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        locale={locale as Locale}
        dict={dict}
        kicker={dict.about.ctaKicker}
        title={dict.about.ctaTitle}
        body={dict.about.ctaBody}
      />
    </>
  );
}
