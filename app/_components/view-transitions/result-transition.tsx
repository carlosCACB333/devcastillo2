import { type ReactNode, ViewTransition } from 'react';

/** Tipo de transición que llevan la búsqueda y la paginación. */
export const RESULTS_TRANSITION = 'results';

const onResults = (className: string) => ({ [RESULTS_TRANSITION]: className, default: 'none' });

const ENTER = onResults('result-enter');
const EXIT = onResults('result-exit');
const MOVE = onResults('result-move');

/** Anima una tarjeta al buscar o paginar. En las demás navegaciones y en la carga inicial no hace nada. */
export const ResultTransition = ({ children }: { children: ReactNode }) => (
  <ViewTransition enter={ENTER} exit={EXIT} update={MOVE} default='none'>
    {children}
  </ViewTransition>
);
