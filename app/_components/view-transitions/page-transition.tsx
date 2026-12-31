import { type ReactNode, ViewTransition } from 'react';

const DIRECTIONS = { 'nav-forward': 'nav-forward', 'nav-back': 'nav-back', default: 'none' };

/**
 * Desliza la página según el sentido de la navegación, indicado con `transitionTypes` en el enlace.
 * Va en cada `page.tsx` y no en el layout, que no se desmonta al navegar.
 */
export const PageTransition = ({ children }: { children: ReactNode }) => (
  <ViewTransition enter={DIRECTIONS} exit={DIRECTIONS} default='none'>
    {children}
  </ViewTransition>
);
