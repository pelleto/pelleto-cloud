import { useEffect, useState } from 'react';
import { Appearance, Platform, useColorScheme } from 'react-native';
import { palettes } from './theme';

export type Theme = 'system' | 'light' | 'dark';
type Scheme = keyof typeof palettes;

const web = Platform.OS === 'web';
let chosen: Theme = 'system';
const listeners = new Set<() => void>();
const phone = web
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : undefined;

function current(): Scheme {
  return chosen === 'system' ? (phone?.matches ? 'dark' : 'light') : chosen;
}

function refresh() {
  // Colours the browser's own bars.
  document
    .querySelector('meta[name=theme-color]')
    ?.setAttribute('content', palettes[current()].bg);
  listeners.forEach((notify) => notify());
}
phone?.addEventListener('change', refresh);

export function setTheme(theme: Theme) {
  if (!web) {
    Appearance.setColorScheme(theme === 'system' ? 'unspecified' : theme);
    return;
  }
  chosen = theme;
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  refresh();
}

// The theme on screen now, for what cannot follow a themed colour, like Google Maps.
export function useScheme(): Scheme {
  const native = useColorScheme();
  const [scheme, setScheme] = useState(current);
  useEffect(() => {
    const update = () => setScheme(current());
    update();
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  if (web) return scheme;
  return native === 'light' ? 'light' : 'dark';
}
