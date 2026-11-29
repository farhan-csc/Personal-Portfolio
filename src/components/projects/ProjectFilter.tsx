'use client';

import { useMemo, useState } from 'react';
import type { Project, ProjectCategory } from '@/content/types';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';
import { ProjectCard } from '@/components/projects/ProjectCard';

type Filter = 'all' | ProjectCategory;

type Props = {
  projects: Project[];
  locale: Locale;
  dict: Dictionary;
};

export function ProjectFilter({ projects, locale, dict }: Props) {
  const [active, setActive] = useState<Filter>('all');

  const counts = useMemo(() => {
    return {
      all: projects.length,
      web: projects.filter((project) => project.category === 'web').length,
      mobile: projects.filter((project) => project.category === 'mobile').length,
      other: projects.filter((project) => project.category === 'other').length,
    } satisfies Record<Filter, number>;
  }, [projects]);

  const options: { value: Filter; label: string }[] = [
    { value: 'all', label: dict.common.all },
    { value: 'web', label: dict.common.web },
    { value: 'mobile', label: dict.common.mobile },
    { value: 'other', label: dict.common.other },
  ];

  const visible = useMemo(
    () =>
      active === 'all'
        ? projects
        : projects.filter((project) => project.category === active),
    [active, projects],
  );

  return (
    <div>
      <div
        role="group"
        aria-label={dict.projects.filterLabel}
        className="flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const isActive = active === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActive(option.value)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                isActive
                  ? 'border-ink bg-ink text-bg'
                  : 'border-ink/25 text-ink hover:border-ink'
              }`}
            >
              {option.label}
              <span className="text-[11px] opacity-70">{counts[option.value]}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-xs uppercase tracking-[0.1em] text-muted" aria-live="polite">
        {dict.projects.count.replace('{count}', String(visible.length))}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              dict={dict}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-card border border-dashed border-ink/25 p-10 text-center">
          <p className="heading text-xl">{dict.projects.empty}</p>
          <p className="mt-2 text-sm text-muted">{dict.projects.emptyHint}</p>
        </div>
      )}
    </div>
  );
}
