import {
  useCallback,
  useEffect,
  useState
} from 'react';

import {
  DEFAULT_THEME_ID,
  THEME_STORAGE_KEY,
  THEMES,
} from './theme.constants';

import type { ThemeId, ThemeTokens } from './theme.types';

// region -------- Functions & Constants --------
const TOKEN_TO_CSS_VAR: Record<keyof ThemeTokens, string> = {
  canvas:          '--theme-canvas',
  surface:         '--theme-surface',
  surfaceElevated: '--theme-surface-elevated',
  ink:             '--theme-ink',
  inkMuted:        '--theme-ink-muted',
  inkInverted:     '--theme-ink-inverted',
  accent:          '--theme-accent',
  accentHover:     '--theme-accent-hover',
  accentSoft:      '--theme-accent-soft',
  edge:            '--theme-edge',
  edgeStrong:      '--theme-edge-strong',
  shadowCard:      '--theme-shadow-card',
  shadowGlow:      '--theme-shadow-glow',
};

function applyTokensToRoot(tokens: ThemeTokens) {
  const root = document.documentElement;
  (Object.keys(TOKEN_TO_CSS_VAR) as Array<keyof ThemeTokens>).forEach(
    (key) => root.style.setProperty(TOKEN_TO_CSS_VAR[key], tokens[key]));
}

function getInitialTheme(): ThemeId {
  const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
  if (saved && saved in THEMES) return saved;
  return DEFAULT_THEME_ID;
}
// endregion

export function useTheme() {
  const [themeId, setThemeId] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    const theme = THEMES[themeId];
    applyTokensToRoot(theme.tokens);
    localStorage.setItem(THEME_STORAGE_KEY, themeId);
  }, [themeId]);

  const setCustomAccent = useCallback((hexColor: string) => {
    const root = document.documentElement;
    root.style.setProperty('--theme-accent', hexColor);
    root.style.setProperty('--theme-accent-hover', hexColor);
    root.style.setProperty('--theme-accent-soft', `${hexColor}24`);
    root.style.setProperty('--theme-edge-strong', `${hexColor}73`);
    root.style.setProperty('--theme-shadow-glow', `0 0 24px -4px ${hexColor}40`);
  }, []);

  return {
    themeId,
    currentTheme: THEMES[themeId],
    setThemeId,
    setCustomAccent,
  };
}