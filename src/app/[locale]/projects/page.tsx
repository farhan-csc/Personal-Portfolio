import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { pageMetadata } from '@/lib/seo';
import { getProjects } from '@/content/projects';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProjectFilter } from '@/components/projects/ProjectFilter';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return pageMetadata({
    locale,
    path: '/projects',
    title: dict.meta.projects.title,
    description: dict.meta.projects.description,
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale as Locale);
  const projects = getProjects();

  return (
    <>
      <PageHeader
        kicker={dict.projects.kicker}
        title={dict.projects.title}
        body={dict.projects.body}
      />

      <section className="pb-20 lg:pb-32">
        <div className="container-page">
          <ProjectFilter
            projects={projects}
            locale={locale as Locale}
            dict={dict}
          />
        </div>
      </section>
    </>
  );
}
