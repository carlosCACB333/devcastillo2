import { Route } from 'next';
import Link from 'next/link';
import { ReactNode } from 'react';
import { ExpandableImage } from './expandable-image';
import { Card, CardContent, CardFooter } from '@/app/_components/ui';

interface Props {
  caption?: ReactNode;
  title?: ReactNode;
  children?: ReactNode;
  /** Al pulsar la tarjeta, la imagen se amplía en un visor. No se combina con `href`. */
  imageSrc?: string;
  imageCaption?: ReactNode;
  href?: Route;
  linkLabel?: string;
  footer?: ReactNode;
  titleSize?: 'md' | 'lg' | 'xl' | '2xl';
  padding?: boolean;
}

const TITLE_SIZES: Record<string, string> = {
  md: 'text-md',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
};

export const CardSimple = ({
  caption,
  title,
  imageSrc,
  imageCaption,
  children,
  href,
  linkLabel,
  titleSize = 'lg',
  footer,
  padding = true,
}: Props) => {
  const isExternal = href?.startsWith('http');
  const linkText = linkLabel ?? (typeof title === 'string' ? title : 'Abrir tarjeta');

  return (
    <Card className='group relative overflow-hidden'>
      {imageSrc && (
        <ExpandableImage src={imageSrc} title={typeof title === 'string' ? title : ''} caption={imageCaption} />
      )}
      <div className={`${padding ? 'space-y-6 p-6 md:p-8' : ''} ${href || imageSrc ? 'pointer-events-none' : ''}`}>
        <CardContent className='space-y-3'>
          {caption && <div className='text-muted text-xs font-semibold tracking-[0.24em] uppercase'>{caption}</div>}
          {title && <div className={`${TITLE_SIZES[titleSize]} font-semibold tracking-tight`}>{title}</div>}
          {children && <div className='text-foreground-2 text-sm leading-7'>{children}</div>}
        </CardContent>
        {footer && (
          <>
            <div className='border-t' />
            <CardFooter className='[&_a]:pointer-events-auto [&_a]:relative [&_a]:z-30'>{footer}</CardFooter>
          </>
        )}
      </div>

      {href && (
        <Link
          href={href}
          aria-label={linkText}
          className='focus-visible:ring-accent absolute inset-0 z-20 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-inset'
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noreferrer' : undefined}
        >
          <span className='sr-only'>{linkText}</span>
        </Link>
      )}
    </Card>
  );
};
