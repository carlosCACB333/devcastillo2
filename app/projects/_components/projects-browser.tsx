'use client';

import { useSearchQuery } from '@/app/_hooks/use-search-query';
import { searchItems } from '@/app/_utils/search';
import type { ProjectItem } from '../_services/get-projects';
import { ProjectsResults } from '../_slots/projects-results';
import { ProjectsSearchSection } from '../_slots/projects-search-section';
import { ProjectsSummary } from '../_slots/projects-summary';

interface Props {
  projects: ProjectItem[];
}

/** Buscador y resultados según la URL. */
export const ProjectsBrowser = ({ projects }: Props) => <ProjectsView projects={projects} {...useSearchQuery()} />;

/** La misma vista sin leer la URL: es lo que se incluye en el HTML estático. */
export const ProjectsView = ({ projects, q = '', page = 1 }: Props & { q?: string; page?: number }) => {
  const { results, pagination } = searchItems(projects, { q, page });

  return (
    <>
      <ProjectsSearchSection defaultQuery={q} totalCount={pagination.totalCount} />
      <ProjectsSummary q={q} totalCount={pagination.totalCount} />
      <ProjectsResults projects={results} pagination={pagination} q={q} />
    </>
  );
};
