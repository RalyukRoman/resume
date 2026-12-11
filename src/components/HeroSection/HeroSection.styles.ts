import { cn } from '../../lib/utils';

export const heroSectionStyles = {
  section: cn(
    'relative overflow-hidden',
    'p-5 sm:p-6',
    'rounded-2xl border border-edge',
    'bg-surface shadow-card',
    'transition-colors duration-300'
  ),

  layout: cn(
    'flex flex-row',
    'items-center text-left',
    'gap-6 sm:gap-10'
  ),

  content: cn(
    'flex flex-1 flex-col min-w-0',
    'items-start',
    'gap-1.5 md:gap-2',
    'md:max-h-40'
  ),

  name: cn(
    'text-2xl sm:text-3xl lg:text-4xl leading-[1.1]',
    'font-[600] tracking-tight uppercase text-ink'
  ),

  role: cn(
    'text-sm sm:text-base leading-tight font-semibold',
    'tracking-[0.075em] uppercase text-ink-muted'
  ),

  divider: cn(
    'max-md:hidden',
    'h-[1.5px] w-full',
    'rounded-full bg-accent'
  ),

  desktopSocials: cn('max-md:hidden pt-0.5'),

  mobileSocials: cn(
    'md:hidden',
    'mt-4 pt-3.5',
    'border-t border-edge'
  ),
} as const;