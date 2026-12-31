'use client';

import { Route } from 'next';
import Form from 'next/form';
import { useRouter } from 'next/navigation';
import type { SubmitEvent } from 'react';
import { CardSimple } from './card-simple';
import { RESULTS_TRANSITION } from './view-transitions/result-transition';
import { Button, Chip } from '@/app/_components/ui';

interface Props {
  defaultQuery?: string;
  totalCount: number;
  action: Route;
  title: string;
  description: string;
}

export const SearchComponent = ({ defaultQuery, totalCount, action, title, description }: Props) => {
  const router = useRouter();

  // <Form> no admite `transitionTypes`, así que la navegación se hace aquí.
  const search = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => params.set(key, String(value)));
    router.push(`${action}?${params}` as Route, { scroll: false, transitionTypes: [RESULTS_TRANSITION] });
  };

  return (
    <CardSimple caption='Buscar'>
      <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
        <div className='space-y-2'>
          <h2 className='text-xl font-semibold tracking-tight'>{title}</h2>
          <p className='text-foreground-2 text-sm leading-6'>{description}</p>
        </div>

        <Form
          className='flex w-full flex-col justify-end gap-3 lg:max-w-xl lg:flex-row'
          action={action}
          onSubmit={search}
        >
          <input type='hidden' name='page' value='1' />
          <label className='sr-only' htmlFor='search-component'>
            Buscar
          </label>
          <input
            id='search-component'
            name='q'
            defaultValue={defaultQuery}
            placeholder='Buscar por nombre...'
            className='placeholder:text-foreground/40 bg-surface h-11 w-full rounded-full border border-(--app-border) px-4 text-sm transition outline-none focus:border-slate-400'
          />
          <Button type='submit' variant='tertiary' size='lg'>
            Buscar
          </Button>
        </Form>
      </div>

      <div className='mt-4 flex flex-wrap items-center gap-3 text-sm'>
        <Chip>{totalCount} resultados</Chip>
        <span className='text-foreground-2'>
          {defaultQuery !== '' ? `Mostrando resultados para "${defaultQuery}"` : 'Mostrando todos los resultados'}
        </span>
      </div>
    </CardSimple>
  );
};
