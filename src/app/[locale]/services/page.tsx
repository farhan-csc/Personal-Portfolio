import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, localize } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import {
  getServicesByCategory,
  serviceCategories,
} from '@/content/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { ServiceCard } from '@/components/services/ServiceCard';
import { ProcessSteps } from '@/components/services/ProcessSteps';
import { Testimonials } from '@/components/services/Testimonials';
import { FaqAccordion } from '@/components/services/FaqAccordion';
import { OrderForm } from '@/components/forms/OrderForm';
import { SectionHeading } from '@/components/ui/SectionHeading';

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
    path: '/services',
    title: dict.meta.services.title,
    description: dict.meta.services.description,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  const groups = serviceCategories.map((category) => ({
    label: localize(locale, category.name),
    options: getServicesByCategory(category.slug).map((service) => ({
      slug: service.slug,
      label: localize(locale, service.name),
      requiresEthics: category.requiresEthicsConsent,
    })),
  }));

  return (
    <>
      <PageHeader
        kicker={dict.services.kicker}
        title={dict.services.title}
        body={dict.services.body}
      >
        <div className="mt-8 max-w-2xl rounded-card border border-dashed border-ink/40 p-5 lg:p-6">
          <p className="label text-muted">{dict.services.ethicsTitle}</p>
          <p className="mt-2 text-sm leading-relaxed">
            {dict.services.ethicsBody}
          </p>
        </div>
      </PageHeader>

      <section className="pb-16 lg:pb-24">
        <div className="container-page space-y-16 lg:space-y-24">
          {serviceCategories.map((category, categoryIndex) => {
            const items = getServicesByCategory(category.slug);
            if (items.length === 0) return null;

            return (
              <div
                key={category.slug}
                id={category.slug}
                className="scroll-mt-24"
              >
                <div className="flex flex-col gap-3 border-t border-ink/15 pt-6 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="label text-muted">
                      0{categoryIndex + 1}
                    </p>
                    <h2 className="heading mt-2 text-[clamp(1.6rem,4vw,2.6rem)]">
                      {localize(locale, category.name)}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                      {localize(locale, category.description)}
                    </p>
                  </div>
                  <p className="label shrink-0 text-muted">
                    {items.length} {dict.nav.services.toLowerCase()}
                  </p>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {items.map((service, index) => (
                    <ServiceCard
                      key={service.slug}
                      service={service}
                      locale={locale as Locale}
                      dict={dict}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading
            kicker={dict.services.processKicker}
            title={dict.services.processTitle}
            body={dict.services.processBody}
          />
          <ProcessSteps steps={dict.services.process} />
        </div>
      </section>

      <Testimonials locale={locale as Locale} dict={dict} variant="grid" />

      <section className="section-sm">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div>
            <p className="label text-muted">{dict.services.faqKicker}</p>
            <h2 className="heading mt-3 text-[clamp(1.8rem,4vw,2.8rem)]">
              {dict.services.faqTitle}
            </h2>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              {dict.services.faqBody}
            </p>
          </div>
          <FaqAccordion locale={locale as Locale} />
        </div>
      </section>

      <section id="pesan" className="scroll-mt-20 pb-20 lg:pb-32">
        <div className="container-page">
          <div className="grid gap-8 rounded-card bg-surface p-6 shadow-soft lg:grid-cols-[0.75fr_1.2fr] lg:gap-14 lg:p-10">
            <div>
              <p className="label text-muted">{dict.services.formKicker}</p>
              <h2 className="heading mt-3 text-[clamp(1.7rem,4vw,2.6rem)]">
                {dict.services.formTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {dict.services.formBody}
              </p>
              <p className="mt-6 text-xs text-muted">
                {dict.contact.responseNote}
              </p>
            </div>

            <OrderForm
              locale={locale as Locale}
              dict={dict}
              groups={groups}
            />
          </div>
        </div>
      </section>
    </>
  );
}
