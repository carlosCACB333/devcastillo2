import { Route } from 'next';
import NextLink, { LinkProps } from 'next/link';
import { ButtonVariants, buttonVariants } from './button';

type Props = LinkProps<Route> & ButtonVariants;

export const ButtonLink = ({ isIconOnly, size, variant, className, ...linkProps }: Props) => (
  <NextLink {...linkProps} className={buttonVariants({ variant, size, isIconOnly, className })} />
);
