import { DynamicColorIOS, Platform } from 'react-native';

// iOS picks the right colour by itself. Android stays dark until its native
// themes are set up.
export function dynamic(_name: string, light: string, dark: string) {
  return Platform.OS === 'ios'
    ? (DynamicColorIOS({ light, dark }) as unknown as string)
    : dark;
}
