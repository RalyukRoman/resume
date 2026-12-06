export type ThemeId = 'sage' | 'midnight' | 'emerald' | 'amber';

export interface ThemeTokens {
  canvas:          string;
  surface:         string;
  surfaceElevated: string;
  ink:             string;
  inkMuted:        string;
  inkInverted:     string;
  accent:          string;
  accentHover:     string;
  accentSoft:      string;
  edge:            string;
  edgeStrong:      string;
  shadowCard:      string;
  shadowGlow:      string;
}

export interface ThemeDefinition {
  id:     ThemeId;
  label:  string;
  swatch: string;
  tokens: ThemeTokens;
}