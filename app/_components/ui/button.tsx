import type { ComponentProps } from 'react';
import { cn } from './cn';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  tertiary: 'btn-tertiary',
  ghost: 'btn-ghost',
} as const;

const SIZES = { sm: 'btn-sm', md: '', lg: 'btn-lg' } as const;

export interface ButtonVariants {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  isIconOnly?: boolean;
}

/** Clases de botón, para usarlas también en enlaces. */
export const buttonVariants = ({
  variant = 'primary',
  size = 'md',
  isIconOnly,
  className,
}: ButtonVariants & { className?: string } = {}) =>
  cn('btn', VARIANTS[variant], SIZES[size], isIconOnly && 'btn-icon', className);

type Props = ComponentProps<'button'> & ButtonVariants;

export const Button = ({ variant, size, isIconOnly, className, type = 'button', ...props }: Props) => (
  <button {...props} type={type} className={buttonVariants({ variant, size, isIconOnly, className })} />
);
