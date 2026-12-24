// The CSS variables are written by theme.ts.
export function dynamic(name: string, _light: string, _dark: string) {
  return `var(--${name})`;
}
