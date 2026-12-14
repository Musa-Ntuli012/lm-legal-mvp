export type ThemeChoice = 'system' | 'light' | 'dark';

export function normalizeThemeChoice(value: unknown): ThemeChoice {
  return value === 'light' || value === 'dark' ? value : 'system';
}

export function readThemeChoice(): ThemeChoice {
  try {
    return normalizeThemeChoice(localStorage.getItem('lm-theme-choice'));
  } catch {
    return 'system';
  }
}
