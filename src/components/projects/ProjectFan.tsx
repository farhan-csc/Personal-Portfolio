import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Project } from '@/content/types';
import { localize } from '@/i18n/dictionaries';
import type { Locale } from '@/i18n/config';
import { ArrowUpRight } from '@/components/ui/icons';

type FanProps = {
  locale: Locale;
  projects: Project[];
  label: string;
};

const TONES = [
  { bg: 'bg-surface', text: 'text-ink' },
  { bg: 'bg-night', text: 'text-night-ink' },
  { bg: 'bg-primary', text: 'text-on-primary' },
  { bg: 'bg-surface', text: 'text-ink' },
  { bg: 'bg-night', text: 'text-night-ink' },
] as const;

const DESKTOP_LAYOUT = [
  { rotate: -17, y: 46, z: 10 },
  { rotate: -8, y: 12, z: 20 },
  { rotate: 0, y: 0, z: 30 },
  { rotate: 8, y: 12, z: 20 },
  { rotate: 17, y: 46, z: 10 },
];

function FanCard({
  project,
  locale,
  index,
  label,
  className = '',
}: {
  project: Project;
  locale: Locale;
  index: number;
  label: string;
  className?: string;
}) {
  const tone = TONES[index % TONES.length];

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      aria-label={`[${String(index + 1).padStart(2, '0')}] ${localize(locale, project.title)} — ${label}`}
      className={`group block overflow-hidden rounded-card border border-ink/10 shadow-card ${tone.bg} ${tone.text} ${className}`}
    >
      <div className="flex items-center justify-between gap-2 px-4 py-3.5">
        <div className="min-w-0">
          <p className="label text-[11px] opacity-70">
            [{String(index + 1).padStart(2, '0')}]
          </p>
          <h3 className="heading mt-1 line-clamp-2 text-[14px] leading-[1.1]">
            {localize(locale, project.title)}
          </h3>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={project.cover}
          alt={localize(locale, project.coverAlt)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          loading={index < 2 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
        />
      </div>
    </Link>
  );
}

export function ProjectFan({ locale, projects, label }: FanProps) {
  if (projects.length === 0) return null;

  return (
    <div>
      {/* HP: deretan yang digeser ke samping (Sitemap bagian 9) */}
      <div className="md:hidden">
        <div className="scroll-row -mx-5 px-5">
          {projects.map((project, index) => (
            <div key={project.slug} className="w-[70vw] max-w-[290px]">
              <FanCard
                project={project}
                locale={locale}
                index={index}
                label={label}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: kipas lima kartu miring */}
      <div className="hidden items-end justify-center md:flex">
        {projects.map((project, index) => {
          const layout =
            DESKTOP_LAYOUT[index] ?? DESKTOP_LAYOUT[DESKTOP_LAYOUT.length - 1];
          return (
            <div
              key={project.slug}
              className="fan-card -mx-2 w-[200px] lg:w-[214px] xl:w-[236px]"
              style={
                {
                  '--fan-rotate': `${layout.rotate}deg`,
                  '--fan-y': `${layout.y}px`,
                  zIndex: layout.z,
                } as CSSProperties
              }
            >
              <FanCard
                project={project}
                locale={locale}
                index={index}
                label={label}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
