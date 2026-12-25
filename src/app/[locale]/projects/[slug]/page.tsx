import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale, locales, type Locale } from '@/i18n/config';
import { getDictionary, localize } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import { getProjectBySlug, projects } from '@/content/projects';
import { site } from '@/content/site';
import { CtaSection } from '@/components/home/CtaSection';
import {
  ArrowLeft,
  ArrowUpRight,
  GitHubIcon,
} from '@/components/ui/icons';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  if (!isLocale(locale) || !project) return {};

  const title = `${localize(locale, project.title)} — ${site.name}`;
  const description = localize(locale, project.summary);

  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title,
    description,
    type: 'article',
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const dict = getDictionary(locale as Locale);
  const title = localize(locale, project.title);
  const paragraphs = localize(locale, project.description).split('\n\n');

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article className="pb-4 pt-8 lg:pt-10">
        <div className="container-page">
          <Link
            href={`/${locale}/projects`}
            className="label inline-flex items-center gap-2 text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            {dict.projectDetail.back}
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.1em] text-muted">
            <span className="rounded-full border border-ink/20 px-3 py-1">
              {dict.common[project.category]}
            </span>
            <span>{project.year}</span>
            {project.featured ? (
              <span className="rounded-full bg-primary px-3 py-1 text-on-primary">
                {dict.common.featured}
              </span>
            ) : null}
          </div>

          <h1 className="display mt-4 max-w-4xl text-[clamp(2.2rem,7vw,4.6rem)]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted lg:text-base">
            {localize(locale, project.summary)}
          </p>

          <dl className="mt-10 grid gap-6 border-y border-ink/15 py-6 sm:grid-cols-3">
            <div>
              <dt className="label text-muted">{dict.common.role}</dt>
              <dd className="mt-1.5 text-sm">
                {localize(locale, project.role)}
              </dd>
            </div>
            <div>
              <dt className="label text-muted">{dict.common.tech}</dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ink/15 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label text-muted">{dict.common.year}</dt>
              <dd className="mt-1.5 text-sm">{project.year}</dd>
            </div>
          </dl>

          <div className="mt-10 overflow-hidden rounded-card border border-ink/10 bg-surface shadow-soft">
            <img
              src={project.cover}
              alt={localize(locale, project.coverAlt)}
              className="aspect-[16/10] w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.45fr_1fr] lg:gap-16">
            <h2 className="heading text-[clamp(1.5rem,3vw,2rem)]">
              {dict.projectDetail.detail}
            </h2>
            <div className="prose-read space-y-5 text-[15px] leading-relaxed lg:text-base">
              {paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>

          {project.nextSteps && project.nextSteps.length > 0 ? (
            <div className="mt-12 grid gap-10 lg:grid-cols-[0.45fr_1fr] lg:gap-16">
              <h2 className="heading text-[clamp(1.5rem,3vw,2rem)]">
                {dict.projectDetail.nextSteps}
              </h2>
              <ul className="space-y-3 text-[15px] leading-relaxed lg:text-base">
                {project.nextSteps.map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40"
                    />
                    <span>{localize(locale, step)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.gallery.length > 0 ? (
            <section className="mt-16 lg:mt-20">
              <h2 className="label text-muted">
                {dict.projectDetail.gallery}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <div
                    key={image.src}
                    className="overflow-hidden rounded-card border border-ink/10 bg-surface"
                  >
                    <img
                      src={image.src}
                      alt={localize(locale, image.alt)}
                      className="aspect-[3/2] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-12 lg:mt-16">
            <h2 className="label text-muted">{dict.projectDetail.links}</h2>
            {project.demoUrl || project.repoUrl || project.videoUrl ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    {dict.common.demo}
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="sr-only">({dict.common.external})</span>
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    {dict.common.repo}
                    <span className="sr-only">({dict.common.external})</span>
                  </a>
                ) : null}
                {project.videoUrl ? (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    {dict.common.video}
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="sr-only">({dict.common.external})</span>
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">
                {dict.projectDetail.noLinks}
              </p>
            )}
          </section>
        </div>
      </article>

      <section className="container-page mt-14 lg:mt-20">
        <Link
          href={`/${locale}/projects/${next.slug}`}
          className="group flex flex-col justify-between gap-4 rounded-card border border-ink/10 bg-surface p-6 shadow-soft transition-colors hover:border-ink/30 sm:flex-row sm:items-center lg:p-8"
        >
          <div>
            <p className="label text-muted">{dict.projectDetail.next}</p>
            <p className="heading mt-2 text-2xl">
              {localize(locale, next.title)}
            </p>
          </div>
          <span className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 transition-colors group-hover:bg-ink group-hover:text-bg">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      </section>

      <CtaSection
        locale={locale as Locale}
        dict={dict}
        kicker={dict.projectDetail.overview}
        title={dict.projectDetail.ctaTitle}
        body={dict.projectDetail.ctaBody}
      />
    </>
  );
}
