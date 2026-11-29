import Link from 'next/link';
import type { Project } from '@/content/types';
import { localize } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ArrowUpRight } from '@/components/ui/icons';

type Props = {
  project: Project;
  locale: Locale;
  dict: Dictionary;
};

export function ProjectCard({ project, locale, dict }: Props) {
  const categoryLabel = dict.common[project.category];

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-ink/10 bg-surface shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
        <img
          src={project.cover}
          alt={localize(locale, project.coverAlt)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
          decoding="async"
        />
        <span className="label absolute left-4 top-4 rounded-full bg-bg/90 px-3 py-1 text-[11px] backdrop-blur-sm">
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.1em] text-muted">
          <span>{project.year}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <h3 className="heading mt-2 text-xl">{localize(locale, project.title)}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
          {localize(locale, project.summary)}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ink/15 px-2.5 py-1 text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
