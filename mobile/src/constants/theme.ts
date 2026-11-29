import '@/global.css';

import { Platform } from 'react-native';

export const VelaColors = {
  background: '#171321',
  surface: '#211B2D',
  surfaceRaised: '#2B2339',
  surfaceSoft: '#342941',
  lavender: '#C4A8F0',
  lavenderStrong: '#A985E8',
  peach: '#F2B6A2',
  text: '#FAF7FF',
  textSecondary: '#B7AEC5',
  textMuted: '#847B93',
  border: 'rgba(255, 255, 255, 0.09)',
  glass: 'rgba(255, 255, 255, 0.07)',
} as const;

export const Colors = {
  light: {
    text: '#241D31',
    background: '#F8F5FB',
    backgroundElement: '#F0EAF6',
    backgroundSelected: '#E8DDF3',
    textSecondary: '#776D84',
  },
  dark: {
    text: VelaColors.text,
    background: VelaColors.background,
    backgroundElement: VelaColors.surface,
    backgroundSelected: VelaColors.surfaceSoft,
    textSecondary: VelaColors.textSecondary,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'Arial, sans-serif',
    serif: 'Georgia, serif',
    rounded: 'Arial, sans-serif',
    mono: 'monospace',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
