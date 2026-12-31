import { CardSimple } from '../../_components/card-simple';
import { PaginationComponent } from '../../_components/pagination-component';
import { ResultTransition } from '../../_components/view-transitions/result-transition';
import { PaginationInfo } from '../../_types';
import type { CertificationItem } from '../_services/get-certificates';
import { Chip } from '@/app/_components/ui';

interface Props {
  certifications: CertificationItem[];
  pagination: PaginationInfo;
  q?: string;
}

export const CertificatesResults = ({ certifications, pagination, q = '' }: Props) => {
  return (
    <section className='scroll-mt-32 space-y-6 pt-4 md:scroll-mt-(--nav-height)'>
      {certifications.length > 0 ? (
        <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
          {certifications.map((certification, index) => (
            <ResultTransition key={certification.id}>
              <CardSimple
                caption='Certificación'
                title={certification.name}
                imageSrc={certification.picture.url}
                imageCaption={
                  <Chip className='bg-white/90 text-slate-900'>
                    #{String(pagination.showingStart + index).padStart(2, '0')}
                  </Chip>
                }
              />
            </ResultTransition>
          ))}
        </div>
      ) : (
        <CardSimple caption='Sin resultados' title='No hay certificados disponibles.'>
          No se encontraron certificados en este momento. Intenta ajustar tu búsqueda o vuelve a consultar más tarde.
        </CardSimple>
      )}

      {pagination.totalPages > 1 && <PaginationComponent pagination={pagination} path='/certificates' q={q} />}
    </section>
  );
};
