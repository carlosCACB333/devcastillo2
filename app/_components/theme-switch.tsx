'use client';

import { useTheme } from 'next-themes';
import { useMounted } from '../_hooks/use-mounted';
import { MoonIcon, SunIcon } from './icons';
import { Button } from '@/app/_components/ui';

export const ThemeSwitch = () => {
  const { theme, systemTheme, setTheme } = useTheme();
  const isMounted = useMounted();
  const currentTheme = theme === 'system' ? systemTheme : theme;
  const isDarkMode = currentTheme === 'dark';

  const showDark = !isMounted || isDarkMode;

  return (
    <Button
      isIconOnly
      aria-label={showDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      className='shrink-0'
      onClick={() => setTheme(showDark ? 'light' : 'dark')}
      size='sm'
      variant='ghost'
      disabled={!isMounted}
    >
      {showDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
};
