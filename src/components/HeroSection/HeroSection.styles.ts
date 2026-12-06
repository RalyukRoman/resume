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

  avatarWrapper: cn(
    'relative shrink-0',
    'h-30 w-30 sm:h-34 sm:w-34 md:h-40 md:w-40 p-1.5',
    'rounded-full border-2 border-edge-strong',
    'bg-accent-soft shadow-glow'
  ),

  avatarImage: cn(
    'h-full w-full',
    'rounded-full object-cover'
  ),

  avatarFallback: cn(
    'flex items-center justify-center',
    'h-full w-full',
    'rounded-full bg-surface',
    'text-3xl sm:text-4xl font-bold tracking-tight text-accent'
  ),

  content: cn(
    'flex flex-1 flex-col',
    'items-start',
    'gap-2.5'
  ),

  name: cn(
    'text-3xl sm:text-4xl',
    'font-[600] tracking-tight uppercase text-ink'
  ),

  divider: cn(
    'max-md:hidden',
    'h-[1.5px] w-full mt-1',
    'rounded-full bg-accent'
  ),

  role: cn(
    'text-sm sm:text-base font-semibold',
    'tracking-[0.075em] uppercase text-ink-muted'
  ),
} as const;