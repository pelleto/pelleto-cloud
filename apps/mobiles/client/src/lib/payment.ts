import { Platform } from 'react-native';

export type Method = 'card' | 'paypal' | 'apple' | 'google' | 'klarna';

export const methodNames: Record<Method, string> = {
  card: 'Visa •••• 4242',
  paypal: 'PayPal',
  apple: 'Apple Pay',
  google: 'Google Pay',
  klarna: 'Klarna',
};

// Klarna splits a purchase in four, so it is only offered on season-sized amounts.
export const KLARNA_MINIMUM = 300;

// Each phone only offers its own wallet. The web preview goes by the browser's system.
export function wallet(): Method {
  if (Platform.OS === 'web')
    return /iPhone|iPad|Macintosh/.test(navigator.userAgent)
      ? 'apple'
      : 'google';
  return Platform.OS === 'ios' ? 'apple' : 'google';
}

export function methodsFor(price?: number): Method[] {
  const methods: Method[] = [wallet(), 'card', 'paypal'];
  return price !== undefined && price >= KLARNA_MINIMUM
    ? [...methods, 'klarna']
    : methods;
}

// Falls back to the card when the saved method does not exist on this phone.
export function usable(method: Method, price?: number): Method {
  return methodsFor(price).includes(method) ? method : 'card';
}
