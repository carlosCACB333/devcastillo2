/**
 * Única entrada a los componentes base de la interfaz.
 *
 * El resto de la app importa siempre desde `@/app/_components/ui`, nunca un archivo suelto (lo comprueba ESLint).
 * Así, para pasar a una librería basta con cambiar lo que hay en esta carpeta manteniendo nombres y props.
 */
export { Button, buttonVariants, type ButtonVariants } from './button';
export { ButtonLink } from './button-link';
export { Card, CardContent, CardFooter } from './card';
export { Chip } from './chip';
export { ExternalIcon } from './external-icon';
export { Skeleton } from './skeleton';
export { Spinner } from './spinner';
export { TextLink } from './text-link';
