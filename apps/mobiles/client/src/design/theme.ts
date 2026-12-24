import { Platform, TextStyle, ViewStyle } from 'react-native';
import { dynamic } from './dynamic';
// Apple's system colours for each theme, with Pelleto's violet as the tint.
const light = {
  bg: '#F2F2F7',
  surface: '#FFFFFF',
  raised: '#E5E5EA',
  // Row under a finger.
  pressed: '#DCDCE1',
  fill: 'rgba(118,118,128,0.12)',
  thumb: '#FFFFFF',
  line: 'rgba(60,60,67,0.18)',
  text: '#000000',
  // Text on a `text` coloured fill.
  inverse: '#FFFFFF',
  muted: '#6C6C70',
  faint: '#AEAEB2',
  // Violet text and icons.
  accent: '#5B3FE0',
  tint: 'rgba(115,87,246,0.14)',
  success: '#34C759',
  warning: '#9A5B00',
  danger: '#D70015',
  sheet: '#F2F2F7',
  bar: 'rgba(255,255,255,0.94)',
  glass: 'rgba(255,255,255,0.72)',
  edge: 'rgba(0,0,0,0.08)',
  veil: 'rgba(242,242,247,0.95)',
  clear: 'rgba(242,242,247,0)',
  ground: '#EEEDF3',
  park: '#CFE8CF',
  minor: '#FFFFFF',
  medium: '#FFFFFF',
  major: '#D9D3FA',
};
const dark: typeof light = {
  bg: '#000000',
  surface: '#1C1C1E',
  raised: '#2C2C2E',
  pressed: '#3A3A3C',
  fill: 'rgba(118,118,128,0.24)',
  thumb: '#636366',
  line: 'rgba(84,84,88,0.65)',
  text: '#FFFFFF',
  inverse: '#000000',
  muted: '#98989F',
  faint: '#5B5B60',
  accent: '#A99AFF',
  tint: 'rgba(115,87,246,0.32)',
  success: '#30D158',
  warning: '#FFD60A',
  danger: '#FF453A',
  sheet: '#111113',
  bar: 'rgba(36,36,39,0.94)',
  glass: 'rgba(44,44,48,0.62)',
  edge: 'rgba(255,255,255,0.1)',
  veil: 'rgba(0,0,0,0.92)',
  clear: 'rgba(0,0,0,0)',
  ground: '#151A33',
  park: '#1C2A3F',
  minor: '#2A3159',
  medium: '#353E70',
  major: '#465291',
};
export const palettes = { light, dark };
type Name = keyof typeof light;
const names = Object.keys(light) as Name[];
const web = Platform.OS === 'web';

// Each colour follows the theme by itself, see dynamic.ts.
const themed = Object.fromEntries(
  names.map((name) => [name, dynamic(name, light[name], dark[name])]),
) as Record<Name, string>;

if (web) {
  const list = (palette: typeof light) =>
    names.map((name) => `--${name}:${palette[name]}`).join(';');
  const style = document.createElement('style');
  style.textContent = `
    :root{color-scheme:light;${list(light)}}
    @media (prefers-color-scheme:dark){:root{color-scheme:dark;${list(dark)}}}
    :root[data-theme=light]{color-scheme:light;${list(light)}}
    :root[data-theme=dark]{color-scheme:dark;${list(dark)}}`;
  document.head.append(style);
}

export const colors = {
  ...themed,
  // The same in both themes. White text goes on primary.
  primary: '#7357F6',
  white: '#FFFFFF',
  black: '#000000',
};
// Side margin of every page.
export const gutter = 16;

// Offsets that clear the notch and the home indicator. Phone builds get theirs from SafeAreaView.
export const safeTop = (offset: number) =>
  web
    ? (`calc(env(safe-area-inset-top) + ${offset}px)` as unknown as number)
    : offset;
export const safeBottom = (offset: number) =>
  web
    ? (`max(calc(env(safe-area-inset-bottom) + ${offset - 14}px), ${offset}px)` as unknown as number)
    : offset;

// Blurred material behind floating controls, close to iOS glass.
export const glass: ViewStyle = {
  backgroundColor: web ? colors.glass : colors.raised,
  borderWidth: 1,
  borderColor: colors.edge,
  ...(web &&
    ({
      backdropFilter: 'blur(22px) saturate(180%)',
      WebkitBackdropFilter: 'blur(22px) saturate(180%)',
    } as unknown as ViewStyle)),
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
export const radius = { small: 12, card: 24 };
export const fontFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  // San Francisco in Safari, the system font elsewhere.
  default: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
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
// Apple's text styles at the default size.
export const typography = {
  display: type(34, 41, weights.bold),
  h1: type(28, 34, weights.bold),
  h2: type(22, 28, weights.bold),
  title: type(17, 22, weights.semibold),
  body: type(17, 22, weights.regular),
  label: type(15, 20, weights.semibold),
  caption: type(13, 18, weights.regular),
};
