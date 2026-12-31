import { fetchAll } from '@/app/_libs/fetch-all';
import { hygraph } from '@/app/_libs/hygraph';
import { normalizeText, Searchable } from '@/app/_utils/search';
import { ListProjectsQuery, Stage } from '@/graphql/generated/graphql';
import { cacheLife } from 'next/cache';

export type ProjectItem = Omit<ListProjectsQuery['projectsConnection']['edges'][number]['node'], 'detail'> & Searchable;

/**
 * Trae el listado completo para que la página sea estática: se busca y pagina en el navegador.
 * Se renueva una vez al día; si Hygraph falla, se sigue sirviendo la última versión.
 */
export const getProjects = async (): Promise<ProjectItem[]> => {
  'use cache';
  cacheLife({ revalidate: 60 * 60 * 24, expire: 60 * 60 * 24 * 365 });

  const projects = await fetchAll(async (range) => {
    const { projectsConnection } = await hygraph.listProjects({ ...range, stage: Stage.Published });
    return projectsConnection;
  });

  return projects.map(({ detail, ...project }) => ({
    ...project,
    searchText: normalizeText(
      [project.title, project.abstract, detail, ...project.skills.map((skill) => skill.name)].join(' ')
    ),
  }));
};
