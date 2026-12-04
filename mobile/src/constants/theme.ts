import '@/global.css';

import { Platform } from 'react-native';

export const VelaColors = {
  background: '#1B1229',
  surface: '#2A1B33',
  surfaceRaised: '#3A2358',
  surfaceSoft: '#51375D',
  lavender: '#E9D6FF',
  lavenderStrong: '#C8A4FF',
  peach: '#FFB199',
  text: '#FBF5FF',
  textSecondary: '#D4C6DC',
  textMuted: '#A795B2',
  border: 'rgba(233, 214, 255, 0.13)',
  glass: 'rgba(233, 214, 255, 0.08)',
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
