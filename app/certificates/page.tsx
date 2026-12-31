import { pageMetadata } from '@/app/_config/seo';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { SearchPageShell } from '../_components/search-page-shell';
import { CertificatesBrowser, CertificatesView } from './_components/certificates-browser';
import { getCertificates } from './_services/get-certificates';
import { CertificatesHero } from './_slots/certificates-hero';

export default async function CertificatesPage() {
  const certifications = await getCertificates();

  return (
    <SearchPageShell>
      <CertificatesHero />
      <Suspense fallback={<CertificatesView certifications={certifications} />}>
        <CertificatesBrowser certifications={certifications} />
      </Suspense>
    </SearchPageShell>
  );
}

export const metadata: Metadata = pageMetadata({
  title: 'Certificados',
  description:
    'Certificados y certificaciones de Carlos Castillo en desarrollo de software, cloud y tecnologías web, con búsqueda y paginación.',
  path: '/certificates',
});
