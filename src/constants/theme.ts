import { Platform } from 'react-native';

export type Category = 'sprint' | 'endurance';
export type Level = 'beginner' | 'amateur' | 'advanced';

/**
 * Единая цветовая палитра приложения SwimmLove.
 * Тёмная "бассейновая" тема: глубокий синий + неоновый голубой.
 */
export const Colors = {
  background: '#0A1326',
  backgroundAlt: '#0E1A33',
  card: '#152543',
  cardElevated: '#1B2E52',
  border: 'rgba(255,255,255,0.07)',
  primary: '#2BC4F2',
  primarySoft: 'rgba(43,196,242,0.14)',
  accent: '#7CE9FF',
  text: '#F5F8FF',
  textMuted: '#93A6C9',
  textFaint: '#5C7099',
  white: '#FFFFFF',
  overlay: 'rgba(7,12,26,0.55)',
};

export const LevelColors: Record<Level, { main: string; bg: string }> = {
  beginner: { main: '#3EE7A6', bg: 'rgba(62,231,166,0.14)' },
  amateur: { main: '#2BC4F2', bg: 'rgba(43,196,242,0.14)' },
  advanced: { main: '#FF8A6B', bg: 'rgba(255,138,107,0.14)' },
};

export const LevelLabels: Record<Level, string> = {
  beginner: 'Новичок',
  amateur: 'Любитель',
  advanced: 'Профессионал',
};

export const CategoryLabels: Record<Category, string> = {
  sprint: 'Спринт',
  endurance: 'Выносливость',
};

export const CategoryGradients: Record<Category, [string, string]> = {
  sprint: ['#2F6FE0', '#1A3A78'],
  endurance: ['#1FA9C9', '#114E83'],
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
};

export const FontFamily = Platform.select({
  ios: { regular: 'System', medium: 'System', bold: 'System' },
  default: { regular: 'sans-serif', medium: 'sans-serif-medium', bold: 'sans-serif' },
});
