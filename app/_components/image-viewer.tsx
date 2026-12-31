'use client';

import Image from 'next/image';
import { useLayoutEffect, useRef, ViewTransition } from 'react';
import { CloseIcon } from './icons';
import { Button, ExternalIcon } from '@/app/_components/ui';

export interface ViewerImage {
  src: string;
  title: string;
  /** Ancho / alto de la imagen original. */
  ratio: number;
  /** Versión ya descargada, visible mientras llega la grande. */
  placeholder?: string;
}

interface Props {
  image: ViewerImage;
  transitionName: string;
  onClose: () => void;
}

/** Visor a pantalla completa. Su animación también depende de las reglas de `html:has(dialog[open])` en el CSS. */
export const ImageViewer = ({ image, transitionName, onClose }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // En layout effect para que el diálogo ya esté abierto cuando el navegador captura el estado final.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    closeRef.current?.focus();
    // `close()` devuelve el foco a la tarjeta.
    return () => dialog?.close();
  }, []);

  return (
    <ViewTransition enter='viewer' exit='viewer' default='none'>
      <dialog
        ref={dialogRef}
        aria-label={image.title}
        className='fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 text-white backdrop:bg-transparent open:flex open:flex-col'
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
        onClose={(event) => {
          if (!event.currentTarget.open) onClose();
        }}
      >
        <div className='flex h-16 shrink-0 items-center justify-between gap-4 px-4 sm:px-6'>
          <p className='truncate text-sm font-medium'>{image.title}</p>
          <div className='flex shrink-0 items-center gap-4'>
            <a
              href={image.src}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-1 text-sm whitespace-nowrap underline-offset-4 hover:underline'
            >
              Abrir original <ExternalIcon />
            </a>
            <Button
              ref={closeRef}
              isIconOnly
              size='sm'
              variant='ghost'
              aria-label='Cerrar'
              className='text-white hover:bg-white/15'
              onClick={onClose}
            >
              <CloseIcon />
            </Button>
          </div>
        </div>

        <div
          className='flex min-h-0 flex-1 cursor-zoom-out items-center justify-center px-4 pb-8'
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <ViewTransition name={transitionName} share='image-morph' default='none'>
            <div
              className='relative cursor-default overflow-hidden rounded-2xl bg-cover bg-center'
              style={{
                aspectRatio: image.ratio,
                width: `min(100%, calc((100dvh - 7rem) * ${image.ratio}))`,
                backgroundImage: image.placeholder && `url("${image.placeholder}")`,
              }}
            >
              <Image src={image.src} alt={image.title} fill loading='eager' sizes='100vw' className='object-contain' />
            </div>
          </ViewTransition>
        </div>
      </dialog>
    </ViewTransition>
  );
};
