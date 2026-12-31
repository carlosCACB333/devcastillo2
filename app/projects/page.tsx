import { pageMetadata } from '@/app/_config/seo';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageShell } from '../_components/search-page-shell';
import { ProjectsBrowser, ProjectsView } from './_components/projects-browser';
import { getProjects } from './_services/get-projects';
import { ProjectsHero } from './_slots/projects-hero';

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <SearchPageShell>
      <ProjectsHero />
      <Suspense fallback={<ProjectsView projects={projects} />}>
        <ProjectsBrowser projects={projects} />
      </Suspense>
    </SearchPageShell>
  );
}

export const metadata: Metadata = pageMetadata({
  title: 'Proyectos',
  description:
    'Proyectos de desarrollo web y software de Carlos Castillo: aplicaciones full-stack, APIs y arquitecturas con Next.js, React y microservicios.',
  path: '/projects',
});
