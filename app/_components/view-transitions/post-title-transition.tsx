import { type ReactNode, ViewTransition } from 'react';

const SHARE = { 'nav-forward': 'post-title', 'nav-back': 'post-title', default: 'none' };

/** Une el título del listado con el del post: al navegar, uno se transforma en el otro. */
export const PostTitleTransition = ({ slug, children }: { slug: string; children: ReactNode }) => (
  <ViewTransition name={`post-title-${slug}`} share={SHARE} default='none'>
    {children}
  </ViewTransition>
);
