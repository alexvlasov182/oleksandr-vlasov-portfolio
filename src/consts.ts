// Site-wide settings. Edit this file to rebrand the theme.
import type { UIKey } from './i18n/en';

export const SITE = {
  locale: 'en',
  title: 'Oleksandr Vlasov',
  description:
    'Linux infrastructure and robotics operations portfolio. Hands-on work with RHEL, Linux systems, Python automation, containers and technical operations.',
  rssDescription: 'Practical notes on Linux infrastructure, systems administration and robotics operations.',
  ogImage: '/og.jpg',
  author: 'Oleksandr Vlasov',
  footerText: 'Linux Infrastructure · Robotics Operations · Automation',
} as const;

export type SocialIcon = 'github' | 'x' | 'linkedin' | 'rss' | 'email';

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/alexvlasov182', icon: 'github' },
  { label: 'RSS feed', href: '/rss.xml', icon: 'rss' },
];

export interface GiscusConfig {
  enabled: boolean;
  repo: string;
  repoId: string;
  category: string;
  categoryId: string;
  mapping: 'pathname' | 'url' | 'title' | 'og:title' | 'specific' | 'number';
  strict: boolean;
  reactionsEnabled: boolean;
  inputPosition: 'top' | 'bottom';
  lang: string;
  lightTheme: string;
  darkTheme: string;
}

export const GISCUS: GiscusConfig = {
  enabled: false,
  repo: '',
  repoId: '',
  category: 'Announcements',
  categoryId: '',
  mapping: 'pathname',
  strict: true,
  reactionsEnabled: true,
  inputPosition: 'bottom',
  lang: 'en',
  lightTheme: 'light',
  darkTheme: 'dark',
};

export type NavItem =
  | { href: string; label: string; labelKey?: never }
  | { href: string; labelKey: UIKey; label?: never };

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/about/', labelKey: 'nav.about' },
  { href: '/experience/', label: 'Experience' },
  { href: '/works/', label: 'Projects' },
  { href: '/blog/', label: 'Technical Notes' },
];
