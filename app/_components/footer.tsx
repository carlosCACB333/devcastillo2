import { cacheLife } from 'next/cache';
import { profile } from '../_data/portfolio';
import { TextLink } from '@/app/_components/ui';

export const Footer = async () => {
  'use cache';
  cacheLife('max');

  const year = new Date().getFullYear();

  return (
    <footer className='mt-auto border-t py-6 text-center text-sm print:hidden'>
      <div className='mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 sm:flex-row'>
        <div className='text-foreground-2'>
          © {year} {profile.name}. Todos los derechos reservados.
        </div>
        <div className='flex gap-4'>
          <TextLink href='/projects'>Proyectos</TextLink>
          <TextLink href='/blog'>Blog</TextLink>
          <TextLink href='/certificates'>Certificados</TextLink>
        </div>
      </div>
    </footer>
  );
};
