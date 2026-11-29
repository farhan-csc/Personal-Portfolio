import Link from 'next/link';
import { formatIdr } from '@/content/services';
import { whatsappLink } from '@/content/types';
import type { Service } from '@/content/types';
import { interpolate, localize } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/icons';

type Props = {
  service: Service;
  locale: Locale;
  dict: Dictionary;
  index: number;
};

export function ServiceCard({ service, locale, dict, index }: Props) {
  const isDark = index % 2 === 1;
  const name = localize(locale, service.name);
  const message = interpolate(dict.wa.service, { service: name });

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-card p-6 transition-shadow lg:p-7 ${
        isDark
          ? 'bg-night text-night-ink'
          : 'border border-ink/10 bg-surface text-ink shadow-soft'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="heading text-[clamp(1.2rem,2.2vw,1.5rem)]">{name}</h3>
          <span
            aria-hidden
            className={`label shrink-0 pt-1 text-[11px] ${
              isDark ? 'text-night-muted' : 'text-muted'
            }`}
          >
            0{index + 1}
          </span>
        </div>

        <p
          className={`mt-3 text-sm leading-relaxed ${
            isDark ? 'text-night-muted' : 'text-muted'
          }`}
        >
          {localize(locale, service.description)}
        </p>

        <div className="mt-6">
          <p
            className={`label text-[11px] ${
              isDark ? 'text-night-muted' : 'text-muted'
            }`}
          >
            {dict.common.priceFrom}
          </p>
          <p className="heading mt-1 text-xl lg:text-2xl">
            {formatIdr(service.priceFrom)}
          </p>
          <p
            className={`mt-1 text-xs ${
              isDark ? 'text-night-muted' : 'text-muted'
            }`}
          >
            {dict.common.estimate} {service.estDays.min}–
            {service.estDays.max} {dict.common.days}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Link
          href={`/${locale}/services?layanan=${service.slug}#pesan`}
          className="btn btn-primary flex-1"
        >
          {dict.services.orderCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn flex-1 ${
            isDark ? 'btn-outline-light' : 'btn-outline'
          }`}
        >
          <WhatsAppIcon className="h-4 w-4" />
          {dict.services.waCta}
          <span className="sr-only">({dict.common.external})</span>
        </a>
      </div>
    </article>
  );
}
