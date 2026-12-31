import { PaginationInfo } from '../_types';

const PAGE_SIZE = 6;

export interface Searchable {
  /** Texto donde se busca, ya pasado por `normalizeText`. */
  searchText: string;
}

/** Sin tildes ni mayúsculas, para que «gestion» encuentre «Gestión». */
export const normalizeText = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Filtra y pagina en memoria. Una página fuera de rango se ajusta a la última que existe. */
export const searchItems = <T extends Searchable>(
  items: T[],
  { q, page }: { q: string; page: number }
): { results: T[]; pagination: PaginationInfo } => {
  const search = normalizeText(q.trim());
  const matches = search ? items.filter((item) => item.searchText.includes(search)) : items;

  const totalCount = matches.length;
  const totalPages = Math.max(Math.ceil(totalCount / PAGE_SIZE), 1);
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;

  return {
    results: matches.slice(start, start + PAGE_SIZE),
    pagination: {
      totalCount,
      totalPages,
      currentPage,
      showingStart: totalCount === 0 ? 0 : start + 1,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
};
