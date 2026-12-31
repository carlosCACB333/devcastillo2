import { Route } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Profile } from '../_data/portfolio';
import { GithubIcon, LinkedinIcon } from './icons';
import { ThemeSwitch } from './theme-switch';
import { ButtonLink, TextLink } from '@/app/_components/ui';

const navigationItems: { href: Route; label: string }[] = [
  { href: '/blog', label: 'Blog' },
  { href: '/projects', label: 'Proyectos' },
  { href: '/certificates', label: 'Certificados' },
] as const;

interface Props {
  profile: Profile;
}

export const NavBar = ({ profile }: Props) => {
  return (
    <nav className='bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md [view-transition-name:site-header] print:hidden'>
      <div className='mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:h-(--nav-height) md:py-0 lg:px-8'>
        <Link className='flex items-center gap-4' href='/'>
          <Image
            src={profile.avatarUrl}
            alt=''
            width={40}
            height={40}
            loading='eager'
            className='size-10 shrink-0 rounded-full'
          />
          <div>
            <p className='text-foreground text-sm font-medium'>{profile.name}</p>
            <p className='text-foreground-2 text-xs'>{profile.role}</p>
          </div>
        </Link>

        <div className='flex items-center gap-2 max-md:flex-col max-md:items-start md:gap-4'>
          {navigationItems.map((item) => (
            <TextLink key={item.href} href={item.href}>
              {item.label}
            </TextLink>
          ))}
        </div>
        <div className='flex items-center max-md:flex-col'>
          <ButtonLink
            href={profile.linkedin as Route}
            aria-label='LinkedIn'
            target='_blank'
            rel='noreferrer'
            size='sm'
            variant='ghost'
            isIconOnly
          >
            <LinkedinIcon />
          </ButtonLink>
          <ButtonLink
            href={profile.github as Route}
            aria-label='GitHub'
            target='_blank'
            rel='noreferrer'
            size='sm'
            variant='ghost'
            isIconOnly
          >
            <GithubIcon />
          </ButtonLink>
          <ThemeSwitch />
        </div>
      </div>
    </nav>
  );
};
