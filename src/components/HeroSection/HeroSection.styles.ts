import { cn } from '../../lib/utils';

// region -------- Constants --------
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
// endregion