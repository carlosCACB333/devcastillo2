'use client';

import { useSearchParams } from 'next/navigation';

/** Búsqueda y página actuales según la URL. Debe usarse dentro de <Suspense>. */
export const useSearchQuery = () => {
  const params = useSearchParams();

  return {
    q: params.get('q')?.trim() ?? '',
    page: Number.parseInt(params.get('page') ?? '1', 10) || 1,
  };
};
