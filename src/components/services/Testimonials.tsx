import { getTestimonials } from '@/content/faqs';
import { localize } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

type Props = {
  locale: Locale;
  dict: Dictionary;
  variant?: 'band' | 'grid';
};

function Initial({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="label grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-on-primary"
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function Testimonials({ locale, dict, variant = 'band' }: Props) {
  const items = getTestimonials();
  if (items.length === 0) return null;

  if (variant === 'band') {
    const first = items[0];

    return (
      <section className="container-page py-16 lg:py-24">
        <div className="rounded-card bg-night px-6 py-10 text-night-ink lg:px-12 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.5fr] lg:gap-14">
            <div>
              <p className="label text-night-muted">
                {dict.home.testimonialsKicker}
              </p>
              <h2 className="heading mt-2 text-[clamp(1.6rem,3.2vw,2.4rem)]">
                {dict.home.testimonialsTitle}
              </h2>
              <p className="mt-2 text-sm text-night-muted">
                {dict.home.testimonialsBody}
              </p>
            </div>

            <figure>
              <blockquote className="text-[clamp(1.05rem,1.9vw,1.45rem)] leading-snug">
                <span aria-hidden className="text-primary">
                  “
                </span>
                {localize(locale, first.content)}
                <span aria-hidden className="text-primary">
                  ”
                </span>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Initial name={first.authorName} />
                <div>
                  <p className="text-sm font-semibold">{first.authorName}</p>
                  <p className="text-xs text-night-muted">
                    {localize(locale, first.authorOrigin)}
                  </p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-night py-20 text-night-ink lg:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="label text-night-muted">
              {dict.home.testimonialsKicker}
            </p>
            <h2 className="heading mt-3 text-[clamp(1.85rem,5vw,3.4rem)]">
              {dict.services.testimonialsTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-night-muted">
              {dict.home.testimonialsBody}
            </p>
          </div>
          <p aria-hidden className="display hidden text-[7rem] leading-none text-primary/80 md:block">
            ”
          </p>
        </div>

        <div className="scroll-row mt-10 -mx-5 px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0">
          {items.map((item) => (
            <figure
              key={item.id}
              className="flex w-[80vw] max-w-[340px] flex-col justify-between rounded-card border border-night-line bg-night-surface p-6 md:w-auto md:max-w-none"
            >
              <blockquote className="text-[15px] leading-relaxed text-night-ink/90">
                “{localize(locale, item.content)}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-night-line pt-5">
                <Initial name={item.authorName} />
                <div>
                  <p className="text-sm font-semibold">{item.authorName}</p>
                  <p className="text-xs text-night-muted">
                    {localize(locale, item.authorOrigin)}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
