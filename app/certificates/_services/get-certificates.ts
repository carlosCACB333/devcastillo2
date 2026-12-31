import { fetchAll } from '@/app/_libs/fetch-all';
import { hygraph } from '@/app/_libs/hygraph';
import { normalizeText, Searchable } from '@/app/_utils/search';
import { ListCertificationsQuery, Stage } from '@/graphql/generated/graphql';
import { cacheLife } from 'next/cache';

export type CertificationItem = ListCertificationsQuery['certificationsConnection']['edges'][number]['node'] &
  Searchable;

/**
 * Trae el listado completo para que la página sea estática: se busca y pagina en el navegador.
 * Se renueva una vez al día; si Hygraph falla, se sigue sirviendo la última versión.
 */
export const getCertificates = async (): Promise<CertificationItem[]> => {
  'use cache';
  cacheLife({ revalidate: 60 * 60 * 24, expire: 60 * 60 * 24 * 365 });

  const certifications = await fetchAll(async (range) => {
    const { certificationsConnection } = await hygraph.listCertifications({ ...range, stage: Stage.Published });
    return certificationsConnection;
  });

  return certifications.map((certification) => ({
    ...certification,
    searchText: normalizeText(certification.name),
  }));
};
