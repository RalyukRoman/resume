import type { ThemeDefinition, ThemeId } from './theme.types';

// region -------- Constants --------
export const DEFAULT_THEME_ID: ThemeId = 'sage';
export const THEME_STORAGE_KEY = 'cv-portfolio-theme';

export const THEMES: Record<ThemeId, ThemeDefinition> = {
  sage: {
    id: 'sage',
    label: 'Sage Editorial',
    swatch: '#4a7c59',
    tokens: {
      canvas:          '#f6f8f7',
      surface:         '#ffffff',
      surfaceElevated: '#e4efe8',
      ink:             '#18181b',
      inkMuted:        '#52525b',
      inkInverted:     '#ffffff',
      accent:          '#4a7c59',
      accentHover:     '#3a6346',
      accentSoft:      '#cee3d4',
      edge:            'rgba(24, 24, 27, 0.12)',
      edgeStrong:      'rgba(74, 124, 89, 0.45)',
      shadowCard:      '0 8px 24px -6px rgba(24, 24, 27, 0.06)',
      shadowGlow:      '0 4px 18px -2px rgba(74, 124, 89, 0.22)',
    },
  },
  midnight: {
    id: 'midnight',
    label: 'Midnight Slate',
    swatch: '#38bdf8',
    tokens: {
      canvas:          '#090d16',
      surface:         '#111827',
      surfaceElevated: '#1e293b',
      ink:             '#f8fafc',
      inkMuted:        '#94a3b8',
      inkInverted:     '#090d16',
      accent:          '#38bdf8',
      accentHover:     '#7dd3fc',
      accentSoft:      'rgba(56, 189, 248, 0.14)',
      edge:            'rgba(148, 163, 184, 0.16)',
      edgeStrong:      'rgba(56, 189, 248, 0.45)',
      shadowCard:      '0 10px 30px -10px rgba(0, 0, 0, 0.65)',
      shadowGlow:      '0 0 24px -4px rgba(56, 189, 248, 0.25)',
    },
  },
  emerald: {
    id: 'emerald',
    label: 'Matrix Forest',
    swatch: '#10b981',
    tokens: {
      canvas:          '#06110e',
      surface:         '#0c1f1a',
      surfaceElevated: '#132e27',
      ink:             '#ecfdf5',
      inkMuted:        '#6ee7b7',
      inkInverted:     '#06110e',
      accent:          '#10b981',
      accentHover:     '#34d399',
      accentSoft:      'rgba(16, 185, 129, 0.15)',
      edge:            'rgba(110, 231, 183, 0.15)',
      edgeStrong:      'rgba(16, 185, 129, 0.5)',
      shadowCard:      '0 12px 32px -10px rgba(0, 0, 0, 0.75)',
      shadowGlow:      '0 0 26px -4px rgba(16, 185, 129, 0.28)',
    },
  },
  amber: {
    id: 'amber',
    label: 'Warm Obsidian',
    swatch: '#f59e0b',
    tokens: {
      canvas:          '#12100e',
      surface:         '#1c1917',
      surfaceElevated: '#292524',
      ink:             '#fafaf9',
      inkMuted:        '#a8a29e',
      inkInverted:     '#12100e',
      accent:          '#f59e0b',
      accentHover:     '#fbbf24',
      accentSoft:      'rgba(245, 158, 11, 0.15)',
      edge:            'rgba(168, 162, 158, 0.16)',
      edgeStrong:      'rgba(245, 158, 11, 0.45)',
      shadowCard:      '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
      shadowGlow:      '0 0 24px -4px rgba(245, 158, 11, 0.24)',
    },
  },
};

export const THEME_LIST = Object.values(THEMES);
// endregion