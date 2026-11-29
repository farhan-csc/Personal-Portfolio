import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary, localize } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { whatsappLink } from '@/content/types';
import { getServicesByCategory, serviceCategories } from '@/content/services';
import { PageHeader } from '@/components/ui/PageHeader';
import { OrderForm } from '@/components/forms/OrderForm';
import {
  ArrowUpRight,
  MailIcon,
  socialIcons,
  WhatsAppIcon,
} from '@/components/ui/icons';
import Link from 'next/link';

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
    path: '/contact',
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);

  const groups = serviceCategories.map((category) => ({
    label: localize(locale as Locale, category.name),
    options: getServicesByCategory(category.slug).map((service) => ({
      slug: service.slug,
      label: localize(locale as Locale, service.name),
      requiresEthics: category.requiresEthicsConsent,
    })),
  }));

  return (
    <>
      <PageHeader
        kicker={dict.contact.kicker}
        title={dict.contact.title}
        body={dict.contact.body}
      />

      <section className="pb-14 lg:pb-20">
        <div className="container-page grid gap-5 md:grid-cols-3">
          <a
            href={`mailto:${site.email}`}
            className="group flex flex-col justify-between rounded-card border border-ink/10 bg-surface p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between">
              <MailIcon className="h-6 w-6" />
              <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div className="mt-8">
              <p className="label text-muted">{dict.contact.emailTitle}</p>
              <p className="mt-1 break-all text-[15px] font-semibold">
                {site.email}
              </p>
              <p className="mt-1 text-xs text-muted">
                {dict.contact.emailBody}
              </p>
            </div>
          </a>

          <a
            href={whatsappLink(dict.wa.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-card bg-night p-6 text-night-ink transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start justify-between">
              <WhatsAppIcon className="h-6 w-6" />
              <ArrowUpRight className="h-4 w-4 text-night-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <div className="mt-8">
              <p className="label text-night-muted">{dict.contact.waTitle}</p>
              <p className="mt-1 text-[15px] font-semibold">
                +{site.whatsapp}
              </p>
              <p className="mt-1 text-xs text-night-muted">
                {dict.contact.waBody}
              </p>
            </div>
          </a>

          <div className="flex flex-col justify-between rounded-card border border-ink/10 bg-surface p-6 shadow-soft">
            <div>
              <p className="label text-muted">{dict.contact.socialTitle}</p>
              <p className="mt-1 text-xs text-muted">
                {dict.contact.socialBody}
              </p>
            </div>
            <ul className="mt-6 space-y-2.5">
              {site.socials.map((social) => {
                const Icon =
                  socialIcons[social.label as keyof typeof socialIcons];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 text-sm transition-colors hover:text-primary"
                    >
                      <span className="inline-flex items-center gap-2">
                        {Icon ? <Icon className="h-4 w-4" /> : null}
                        {social.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section id="pesan" className="scroll-mt-20 pb-20 lg:pb-32">
        <div className="container-page">
          <div className="grid gap-8 rounded-card bg-surface p-6 shadow-soft lg:grid-cols-[0.75fr_1.2fr] lg:gap-14 lg:p-10">
            <div>
              <p className="label text-muted">{dict.contact.formKicker}</p>
              <h2 className="heading mt-3 text-[clamp(1.7rem,4vw,2.6rem)]">
                {dict.contact.formTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {dict.contact.formBody}
              </p>
              <p className="mt-6 text-xs text-muted">
                {dict.contact.responseNote}
              </p>
              <Link
                href={`/${locale}/privacy`}
                className="link-underline mt-6 inline-block text-xs text-muted"
              >
                {dict.footer.privacy}
              </Link>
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
