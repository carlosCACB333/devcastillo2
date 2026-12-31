'use client';

import Link from 'next/link';
import { PaginationInfo } from '../_types';
import { UrlQueryBuilder } from '../_utils/url';
import { Route } from 'next';
import { useLayoutEffect, useRef } from 'react';
import { RESULTS_TRANSITION } from './view-transitions/result-transition';
import { buttonVariants } from '@/app/_components/ui';

interface Props {
  pagination: PaginationInfo;
  path: Route;
  q?: string;
}

export const PaginationComponent = ({ pagination, path, q }: Props) => {
  const navRef = useRef<HTMLElement>(null);
  const shouldScroll = useRef(false);

  // Sube al inicio de los resultados y no de la página: así se ve entrar a las tarjetas nuevas.
  useLayoutEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    navRef.current?.closest('section')?.scrollIntoView({ behavior: 'instant' });
  }, [pagination.currentPage]);

  const linkProps = {
    scroll: false,
    transitionTypes: [RESULTS_TRANSITION],
    onNavigate: () => {
      shouldScroll.current = true;
    },
  };

  const linkClass = buttonVariants({ variant: 'ghost', size: 'sm' });
  const baseHref = UrlQueryBuilder.create(path).set('q', q || '');
  const pageHref = (page: number) => baseHref.set('page', page).build();

  return (
    <nav
      ref={navRef}
      aria-label='Paginación'
      className='flex flex-col items-center justify-between gap-4 rounded-[1.5rem] border border-(--app-border) px-6 py-4 sm:flex-row'
    >
      <div className='text-foreground-2 text-sm'>
        Página {pagination.currentPage} de {pagination.totalPages}
      </div>

      <div className='flex flex-wrap items-center gap-2'>
        {pagination.hasPreviousPage ? (
          <Link href={pageHref(pagination.currentPage - 1)} {...linkProps} className={linkClass}>
            Anterior
          </Link>
        ) : (
          <span aria-disabled='true' className={linkClass}>
            Anterior
          </span>
        )}

        {pagination.hasNextPage ? (
          <Link href={pageHref(pagination.currentPage + 1)} {...linkProps} className={linkClass}>
            Siguiente
          </Link>
        ) : (
          <span aria-disabled='true' className={linkClass}>
            Siguiente
          </span>
        )}
      </div>
    </nav>
  );
};
