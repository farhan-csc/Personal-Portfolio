import Link from 'next/link';
import {
  formatIdr,
  getServicesByCategory,
  serviceCategories,
} from '@/content/services';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { localize } from '@/i18n/dictionaries';
import { ArrowRight } from '@/components/ui/icons';

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function ServiceSummary({ locale, dict }: Props) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {serviceCategories.map((category, index) => {
        const items = getServicesByCategory(category.slug);
        if (items.length === 0) return null;

        const cheapest = Math.min(...items.map((item) => item.priceFrom));
        const first = items[0];
        const isDark = index % 2 === 1;

        return (
          <article
            key={category.slug}
            className={`flex flex-col justify-between rounded-card p-6 lg:p-8 ${
              isDark
                ? 'bg-night text-night-ink'
                : 'bg-surface text-ink border border-ink/10 shadow-soft'
            }`}
          >
            <div>
              <p
                className={`label ${isDark ? 'text-night-muted' : 'text-muted'}`}
              >
                0{index + 1} — {items.length} {dict.nav.services.toLowerCase()}
              </p>
              <h3 className="heading mt-3 text-[clamp(1.45rem,3vw,2.1rem)]">
                {localize(locale, category.name)}
              </h3>
              <p
                className={`mt-3 max-w-sm text-[15px] leading-relaxed ${
                  isDark ? 'text-night-muted' : 'text-muted'
                }`}
              >
                {localize(locale, category.description)}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p
                  className={`label ${
                    isDark ? 'text-night-muted' : 'text-muted'
                  }`}
                >
                  {dict.common.priceFrom}
                </p>
                <p className="heading mt-1 text-xl lg:text-2xl">
                  {formatIdr(cheapest)}
                </p>
              </div>
              <Link
                href={`/${locale}/services?layanan=${first.slug}#pesan`}
                className="btn btn-primary"
              >
                {dict.common.order}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
