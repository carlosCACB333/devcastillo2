import type { ComponentProps } from 'react';
import { cn } from './cn';

type Props = ComponentProps<'div'>;

export const Card = ({ className, ...props }: Props) => <div {...props} className={cn('card', className)} />;

export const CardContent = ({ className, ...props }: Props) => (
  <div {...props} className={cn('card-content', className)} />
);

export const CardFooter = ({ className, ...props }: Props) => (
  <div {...props} className={cn('card-footer', className)} />
);
