import { cn } from '../../lib/utils';

export const SOCIAL_LINK_SIZES = {
  sm: 'h-8 w-8 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
} as const;

export const SOCIAL_ICON_SIZES = {
  sm: 'h-4 w-4',
  md: 'h-[18px] w-[18px]',
} as const;

export const socialLinksStyles = {
  list: cn('flex flex-wrap items-center gap-2'),

  link: cn(
    'inline-flex items-center justify-center',
    'border border-edge bg-surface-elevated/60 text-ink-muted',
    'transition-all duration-200',
    'hover:border-edge-strong hover:bg-accent-soft hover:text-accent hover:-translate-y-0.5',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface'
  ),
} as const;
