import { useState } from 'react';
import { cn }       from '../../lib/utils';

import {
  AVATAR_FALLBACK_TEXT_SIZES,
  AVATAR_SIZES,
  avatarStyles,
  avatarZebraMaskStyle,
} from './Avatar.styles';

// region -------- Interfaces --------
export type AvatarSize = keyof typeof AVATAR_SIZES;

export interface AvatarProps {
  src?: string;
  alt: string;
  name?: string;
  size?: AvatarSize;
  zebraFade?: boolean;
  className?: string;
}
// endregion

// region -------- Functions --------
function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
// endregion

export function Avatar({
  src,
  alt,
  name,
  size = 'lg',
  zebraFade = true,
  className,
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const initials = name ? getInitials(name) : '';

  return (
    <div
      className={cn(avatarStyles.wrapper, AVATAR_SIZES[size], className)}
      style={zebraFade ? avatarZebraMaskStyle : undefined}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className={avatarStyles.image}
          onError={() => setFailedSrc(src ?? null)}
        />
      ) : (
        <div
          className={cn(avatarStyles.fallback, AVATAR_FALLBACK_TEXT_SIZES[size])}
          role="img"
          aria-label={alt}
        >
          {initials ? (
            <span>{initials}</span>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={avatarStyles.fallbackIcon}
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          )}
        </div>
      )}
    </div>
  );
}