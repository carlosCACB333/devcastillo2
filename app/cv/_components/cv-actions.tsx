'use client';

import { DownloadIcon, PrinterIcon } from '@/app/_components/icons';
import { Button } from '@/app/_components/ui';

/**
 * Abre el diálogo de impresión en A3, igual que se ve en pantalla.
 * El tamaño solo se aplica durante esta impresión: Ctrl+P e «Imprimir (A4)» usan el A4 de `cv.css`.
 */
const printLargeSheet = () => {
  const pageStyle = document.createElement('style');
  pageStyle.textContent = '@page { size: A3 portrait; } @media print { .cv { padding: 14mm 20mm; } }';

  document.head.append(pageStyle);
  window.addEventListener('afterprint', () => pageStyle.remove(), { once: true });
  window.print();
};

export const CvActions = () => (
  <div className='mb-6 flex flex-wrap justify-end gap-3 print:hidden'>
    <Button variant='secondary' onClick={() => window.print()}>
      <PrinterIcon size={18} />
      Imprimir (A4)
    </Button>
    <Button onClick={printLargeSheet}>
      <DownloadIcon size={18} />
      Guardar PDF (A3)
    </Button>
  </div>
);
