import { getFaqs } from '@/content/faqs';
import { localize } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';

export function FaqAccordion({ locale }: { locale: Locale }) {
  const items = getFaqs();
  if (items.length === 0) return null;

  return (
    <div className="mt-8 border-t border-ink/15">
      {items.map((item) => (
        <details key={item.id} className="group border-b border-ink/15">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="text-[15px] font-semibold leading-snug lg:text-base">
              {localize(locale, item.question)}
            </span>
            <span
              aria-hidden
              className="relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-ink/30 transition-transform duration-300 group-open:rotate-45"
            >
              <span className="absolute h-px w-3 bg-ink" />
              <span className="absolute h-3 w-px bg-ink" />
            </span>
          </summary>
          <div className="max-w-2xl pb-6 pr-10 text-sm leading-relaxed text-muted">
            {localize(locale, item.answer)}
          </div>
        </details>
      ))}
    </div>
  );
}
