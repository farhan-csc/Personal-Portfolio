import Link from 'next/link';
import type { CSSProperties } from 'react';
import { getFeaturedProjects } from '@/content/projects';
import { site } from '@/content/site';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ArrowRight } from '@/components/ui/icons';
import { ProjectFan } from '@/components/projects/ProjectFan';

type HeroProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Hero({ locale, dict }: HeroProps) {
  const featured = getFeaturedProjects(5);

  return (
    <section className="relative overflow-hidden pb-14 pt-4 lg:pb-24 lg:pt-6">
      <link
        rel="preload"
        as="image"
        href={featured[0]?.cover}
        fetchPriority="high"
      />
      <div className="container-page">
        <div className="relative isolate">
          {/* Potret sesaat: muncul beberapa detik lalu menghilang (referensi) */}
          <div
            aria-hidden
            className="hero-portrait pointer-events-none absolute left-1/2 top-3.5 z-10 w-[min(46vw,210px)] -translate-x-1/2 select-none md:top-1 md:w-[min(36vw,360px)] lg:top-[1.5rem] lg:w-[min(54vw,300px)] xl:w-[min(54vw,370px)]"
          >
            <img
              src="/images/hero-portrait.webp"
              alt=""
              className="h-auto w-full"
              loading="eager"
              decoding="async"
            />
          </div>

          <p className="reveal label flex items-center justify-center gap-2 text-center text-muted">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
            {dict.home.welcome}
          </p>

          <div
            className="reveal relative mt-8 text-center lg:mt-10"
            style={
              {
                '--hero-size': 'clamp(2.2rem, 10.6vw, 8.6rem)',
                animationDelay: '80ms',
              } as CSSProperties
            }
          >
            <div
              className="relative inline-block"
              style={{ fontSize: 'var(--hero-size)' }}
            >
              {/* Balok vertikal merah-oranye di belakang judul */}
              <div
                aria-hidden
                className="absolute left-1/2 -top-[0.12em] h-[calc(100%+0.24em)] w-[0.72em] -translate-x-1/2 bg-primary"
              />

              {/* Judul ganda: salinan garis luar digeser sedikit (Tema Desain 4) */}
              <span
                aria-hidden
                className="display display-tight text-outline pointer-events-none absolute inset-x-0 top-[0.16em] -rotate-[1.6deg] select-none uppercase opacity-45"
              >
                <span className="block">{site.nameFirst}</span>
                <span className="block">{site.nameLast}</span>
              </span>

              <h1 className="display display-tight relative uppercase">
                <span className="block">{site.nameFirst}</span>
                <span className="block">{site.nameLast}</span>
              </h1>
            </div>

            {/* Ornamen tanda plus dan segitiga */}
            <span
              aria-hidden
              className="ornament-plus left-[2%] top-[8%] hidden lg:block"
            >
              +
            </span>
            <span
              aria-hidden
              className="ornament-plus right-[3%] top-[18%] hidden lg:block"
            >
              +
            </span>
            <span
              aria-hidden
              className="ornament-triangle -left-1 top-[52%] hidden rotate-90 lg:block"
            />
            <span
              aria-hidden
              className="ornament-triangle -right-1 top-[52%] hidden -rotate-90 lg:block"
            />
          </div>

          <div className="reveal relative z-20 mt-6 flex flex-col gap-2 border-t border-ink/10 pt-4 text-[11px] uppercase tracking-[0.12em] text-muted sm:flex-row sm:items-center sm:justify-between sm:text-[13px]">
            <span>{localizeTagline(locale)}</span>
            <span>{site.role[locale]}</span>
          </div>

          <div
            className="reveal relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '180ms' }}
          >
            <Link
              href={`/${locale}/projects`}
              className="btn btn-primary btn-lg"
            >
              {dict.common.viewProjects}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/${locale}/services#pesan`}
              className="btn btn-outline btn-lg"
            >
              {dict.common.orderService}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page mt-12 lg:mt-16">
        <h2 className="sr-only">{dict.home.featuredTitle}</h2>
        <ProjectFan
          locale={locale}
          projects={featured}
          label={dict.common.viewProject}
        />
      </div>

      <div className="container-page mt-8 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted lg:mt-10">
        <span aria-hidden className="h-px w-8 bg-ink/30" />
        {dict.common.scroll}
      </div>
    </section>
  );
}

function localizeTagline(locale: Locale) {
  return site.tagline[locale];
}
