import type { CSSProperties } from 'react';
import { cn }                 from '../../lib/utils';

// region -------- Constants --------
export const AVATAR_SIZES = {
  sm: 'h-16 w-16 rounded-xl',
  md: 'h-24 w-24 sm:h-28 sm:w-28 rounded-2xl',
  lg: 'h-30 w-30 sm:h-34 sm:w-34 md:h-40 md:w-40 rounded-2xl sm:rounded-3xl',
} as const;

export const AVATAR_FALLBACK_TEXT_SIZES = {
  sm: 'text-lg',
  md: 'text-2xl sm:text-3xl',
  lg: 'text-3xl sm:text-4xl',
} as const;

const ZEBRA_FADE_GRADIENT = [
  'linear-gradient(135deg,',
  'rgba(0, 0, 0, 1) 0%,',
  'rgba(0, 0, 0, 1) 64%,',
  'transparent 64.3%,',
  'transparent 65.8%,',
  'rgba(0, 0, 0, 0.98) 66.1%,',
  'rgba(0, 0, 0, 0.98) 70.6%,',
  'transparent 70.9%,',
  'transparent 73.4%,',
  'rgba(0, 0, 0, 0.88) 73.7%,',
  'rgba(0, 0, 0, 0.88) 77.2%,',
  'transparent 77.5%,',
  'transparent 80.8%,',
  'rgba(0, 0, 0, 0.72) 81.1%,',
  'rgba(0, 0, 0, 0.72) 83.8%,',
  'transparent 84.1%,',
  'transparent 87.8%,',
  'rgba(0, 0, 0, 0.52) 88.1%,',
  'rgba(0, 0, 0, 0.52) 90%,',
  'transparent 90.3%,',
  'transparent 93.8%,',
  'rgba(0, 0, 0, 0.3) 94.1%,',
  'rgba(0, 0, 0, 0.3) 95.2%,',
  'transparent 95.5%,',
  'transparent 100%)',
].join(' ');

export const avatarZebraMaskStyle: CSSProperties = {
  maskImage: ZEBRA_FADE_GRADIENT,
  WebkitMaskImage: ZEBRA_FADE_GRADIENT,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
};

export const avatarStyles = {
  wrapper: cn(
    'relative shrink-0 overflow-hidden',
    'border-2 border-edge-strong',
    'bg-accent-soft',
    'select-none'
  ),

  image: cn('block h-full w-full object-cover'),

  fallback: cn(
    'flex h-full w-full items-center justify-center',
    'bg-gradient-to-br from-surface-elevated to-accent-soft',
    'font-bold tracking-tight text-accent'
  ),

  fallbackIcon: cn('h-1/2 w-1/2 text-accent/80'),
} as const;
// endregion