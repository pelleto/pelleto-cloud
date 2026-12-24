import type { LatLng, Place } from './place';

// Phone builds: Google Maps is not wired natively yet, so callers use their fallback.
// The web preview uses google.web.ts instead.
export type Suggestion = {
  id: string;
  main: string;
  secondary: string;
  pick: () => Promise<Place | undefined>;
};
export type GoogleStatus = 'loading' | 'ready' | 'failed';

export function useGoogle(): GoogleStatus {
  return 'failed';
}
export async function suggest(_input: string): Promise<Suggestion[]> {
  return [];
}
export async function locate(
  _query: string | LatLng,
): Promise<Place | undefined> {
  return undefined;
}
export async function withTrip(place: Place): Promise<Place> {
  return place;
}
