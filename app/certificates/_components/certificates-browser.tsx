'use client';

import { useSearchQuery } from '@/app/_hooks/use-search-query';
import { searchItems } from '@/app/_utils/search';
import type { CertificationItem } from '../_services/get-certificates';
import { CertificatesResults } from '../_slots/certificates-results';
import { CertificatesSearchSection } from '../_slots/certificates-search-section';
import { CertificatesSummary } from '../_slots/certificates-summary';

interface Props {
  certifications: CertificationItem[];
}

/** Buscador y resultados según la URL. */
export const CertificatesBrowser = ({ certifications }: Props) => (
  <CertificatesView certifications={certifications} {...useSearchQuery()} />
);

/** La misma vista sin leer la URL: es lo que se incluye en el HTML estático. */
export const CertificatesView = ({ certifications, q = '', page = 1 }: Props & { q?: string; page?: number }) => {
  const { results, pagination } = searchItems(certifications, { q, page });

  return (
    <>
      <CertificatesSearchSection defaultQuery={q} totalCount={pagination.totalCount} />
      <CertificatesSummary q={q} totalCount={pagination.totalCount} />
      <CertificatesResults certifications={results} pagination={pagination} q={q} />
    </>
  );
};
