import Link from 'next/link';
import { site } from '@/content/site';
import { whatsappLink } from '@/content/types';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/icons';

type Props = {
  locale: Locale;
  dict: Dictionary;
  title?: string;
  body?: string;
  kicker?: string;
};

export function CtaSection({ locale, dict, title, body, kicker }: Props) {
  return (
    <section className="section-sm">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-card bg-primary px-6 py-12 text-on-primary lg:px-14 lg:py-20">
          <span
            aria-hidden
            className="ornament-plus right-6 top-6 text-on-primary/40"
          >
            +
          </span>
          <span
            aria-hidden
            className="ornament-plus bottom-6 left-6 text-on-primary/40"
          >
            +
          </span>

          <p className="label">
            {kicker ?? dict.home.ctaKicker}
          </p>
          <h2 className="display mt-3 max-w-3xl text-[clamp(1.9rem,6vw,4.2rem)] uppercase">
            {title ?? dict.home.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-on-primary lg:text-base">
            {body ?? dict.home.ctaBody}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/services#pesan`}
              className="btn btn-lg bg-ink text-bg hover:bg-ink/85"
            >
              {dict.common.orderService}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(dict.wa.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg border border-ink text-ink hover:bg-ink hover:text-bg"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {dict.common.whatsapp}
              <span className="sr-only">({dict.common.external})</span>
            </a>
          </div>

          <p className="mt-6 text-xs text-on-primary">
            {site.email}
          </p>
        </div>
      </div>
    </section>
  );
}
