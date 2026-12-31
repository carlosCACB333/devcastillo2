import type { ComponentProps } from 'react';
import { cn } from './cn';

export const Chip = ({ className, ...props }: ComponentProps<'span'>) => (
  <span {...props} className={cn('chip', className)} />
);
