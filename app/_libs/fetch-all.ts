/** Máximo de registros que Hygraph devuelve por consulta. */
const BATCH_SIZE = 100;

interface Connection<T> {
  edges: { node: T }[];
  pageInfo: { hasNextPage: boolean };
}

/** Pide todas las tandas de un listado de Hygraph, una detrás de otra. */
export const fetchAll = async <T>(
  fetchBatch: (range: { first: number; skip: number }) => Promise<Connection<T>>
): Promise<T[]> => {
  const items: T[] = [];
  let hasNextPage = true;

  while (hasNextPage) {
    const { edges, pageInfo } = await fetchBatch({ first: BATCH_SIZE, skip: items.length });
    items.push(...edges.map(({ node }) => node));
    hasNextPage = pageInfo.hasNextPage && edges.length > 0;
  }

  return items;
};
