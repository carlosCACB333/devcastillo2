import { Route } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';
import { Card, CardContent, CardFooter } from '@/app/_components/ui';

interface Props {
  caption?: ReactNode;
  title?: ReactNode;
  children?: ReactNode;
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
        <div className='relative aspect-4/3 overflow-hidden rounded-2xl'>
          <Image
            src={imageSrc}
            alt={typeof title === 'string' ? title : ''}
            className='object-cover transition duration-500 group-hover:scale-105'
            fill
            sizes='(min-width: 768px) 50vw, 100vw'
          />
          {imageCaption && (
            <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 via-black/20 to-transparent p-4'>
              {imageCaption}
            </div>
          )}
        </div>
      )}
      <div className={`${padding ? 'space-y-6 p-6 md:p-8' : ''} ${href ? 'pointer-events-none' : ''}`}>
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
