'use client';

import Image from 'next/image';
import { type MouseEvent, type ReactNode, startTransition, useId, useRef, useState, ViewTransition } from 'react';
import { ImageViewer, type ViewerImage } from './image-viewer';

interface Props {
  src: string;
  title: string;
  caption?: ReactNode;
}

/**
 * Miniatura de una tarjeta que se amplía en un visor. El enlace ocupa toda la tarjeta y apunta a la imagen
 * original, así que sin JavaScript o con Ctrl/⌘ + clic se abre en otra pestaña.
 */
export const ExpandableImage = ({ src, title, caption }: Props) => {
  const transitionName = `image-${useId()}`;
  const thumbnailRef = useRef<HTMLImageElement>(null);
  const [opened, setOpened] = useState<ViewerImage | null>(null);

  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const thumbnail = thumbnailRef.current;
    const ratio = thumbnail?.naturalWidth ? thumbnail.naturalWidth / thumbnail.naturalHeight : 4 / 3;
    startTransition(() => setOpened({ src, title, ratio, placeholder: thumbnail?.currentSrc || undefined }));
  };

  return (
    <>
      {/* Solo puede haber un elemento con cada nombre: mientras el visor está abierto, la miniatura deja su hueco. */}
      {opened ? (
        <div className='aspect-4/3' />
      ) : (
        <ViewTransition name={transitionName} share='image-morph' default='none'>
          <div className='relative aspect-4/3 overflow-hidden rounded-2xl'>
            <Image
              ref={thumbnailRef}
              src={src}
              alt={title}
              className='object-cover transition duration-500 group-hover:scale-105'
              fill
              sizes='(min-width: 768px) 50vw, 100vw'
            />
            {caption && (
              <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 via-black/20 to-transparent p-4'>
                {caption}
              </div>
            )}
          </div>
        </ViewTransition>
      )}

      <a
        href={src}
        target='_blank'
        rel='noreferrer'
        aria-haspopup='dialog'
        aria-label={`Ampliar imagen: ${title}`}
        onClick={open}
        className='focus-visible:ring-accent absolute inset-0 z-20 cursor-zoom-in rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-inset'
      />

      {opened && (
        <ImageViewer
          image={opened}
          transitionName={transitionName}
          onClose={() => startTransition(() => setOpened(null))}
        />
      )}
    </>
  );
};
