import { Platform, TextStyle } from 'react-native';
export const colors = {
  cobalt: '#1F3FD6',
  nuit: '#10206E',
  plough: '#FF5A1F',
  orange: '#FF5A1F',
  window: '#FFC93C',
  frost: '#E8EEFF',
  snow: '#F7F9FF',
  ink: '#10206E',
  muted: '#64748B',
  white: '#FFFFFF',
  border: '#E6EAF5',
  success: '#10B981',
};
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  section: 32,
};
export const radius = { small: 12, card: 20, pill: 999 };
export const fontFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'system-ui',
});
export const weights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;
const type = (
  fontSize: number,
  lineHeight: number,
  fontWeight: TextStyle['fontWeight'],
  letterSpacing = 0,
) => ({ fontFamily, fontSize, lineHeight, fontWeight, letterSpacing });
export const typography = {
  display: type(36, 41, weights.bold, -1.2),
  h1: type(30, 36, weights.bold, -0.9),
  h2: type(23, 29, weights.bold, -0.5),
  title: type(18, 24, weights.semibold, -0.3),
  body: type(16, 23, weights.regular),
  caption: type(13, 19, weights.medium),
  label: type(15, 21, weights.semibold),
};
