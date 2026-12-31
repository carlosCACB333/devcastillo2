import { Route } from 'next';
import Link, { LinkProps } from 'next/link';
import { cn } from './cn';

export const TextLink = ({ className, ...props }: LinkProps<Route>) => (
  <Link {...props} className={cn('text-link', className)} />
);
