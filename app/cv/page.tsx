import { CustomMDX } from '@/app/_components/mdx';
import { pageMetadata } from '@/app/_config/seo';
import { profile } from '@/app/_data/portfolio';
import '@/app/_styles/blog.css';
import '@/app/_styles/cv.css';
import fs from 'fs';
import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import path from 'path';
import { CvActions } from './_components/cv-actions';

/** El CV se escribe en `cv.md`; para guardarlo como PDF se usa la impresión del navegador (ver `cv.css`). */
export default async function CvPage() {
  'use cache';
  cacheLife('max');

  const source = fs.readFileSync(path.join(process.cwd(), 'app', 'cv', 'cv.md'), 'utf-8');

  return (
    <main className='mx-auto w-full max-w-[calc(297mm+4rem)] px-4 py-10 sm:px-6 lg:px-8 lg:py-16 print:max-w-none print:p-0'>
      <CvActions />
      <article className='prose cv'>
        <CustomMDX source={source} components={{ code: 'code' }} />
      </article>
    </main>
  );
}

export const metadata: Metadata = pageMetadata({
  title: 'CV',
  description: `Currículum de ${profile.name}, ${profile.role}: experiencia profesional, formación y competencias técnicas.`,
  path: '/cv',
});
