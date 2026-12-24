/// <reference types="google.maps" />
import { useEffect, useState } from 'react';
import type { GoogleStatus, Suggestion } from './google';
import { metres, montreal, type LatLng, type Place } from './place';

const key = import.meta.env.VITE_GOOGLE_MAPS_KEY;

let loading: Promise<void> | undefined;
let refused = false;
const listeners = new Set<() => void>();

// Loads Google Maps once, on first use.
export function loadGoogle() {
  loading ??= new Promise<void>((resolve, reject) => {
    if (!key) return reject(new Error('VITE_GOOGLE_MAPS_KEY is missing'));
    const page = window as unknown as Record<string, () => void>;
    page.pelletoMapsReady = () => resolve();
    // Google calls this when it refuses the key.
    page.gm_authFailure = () => {
      refused = true;
      listeners.forEach((notify) => notify());
    };
    const script = document.createElement('script');
    script.src =
      'https://maps.googleapis.com/maps/api/js?' +
      new URLSearchParams({
        key,
        v: 'weekly',
        loading: 'async',
        libraries: 'places,geocoding,marker',
        language: 'fr-CA',
        region: 'CA',
        callback: 'pelletoMapsReady',
      });
    script.async = true;
    script.onerror = () => reject(new Error('Google Maps could not load'));
    document.head.append(script);
  });
  return loading;
}

export function useGoogle(): GoogleStatus {
  const [status, setStatus] = useState<GoogleStatus>('loading');
  useEffect(() => {
    let active = true;
    const set = (value: GoogleStatus) => active && setStatus(value);
    const onRefused = () => set('failed');
    listeners.add(onRefused);
    loadGoogle().then(
      () => set(refused ? 'failed' : 'ready'),
      () => set('failed'),
    );
    return () => {
      active = false;
      listeners.delete(onRefused);
    };
  }, []);
  return status;
}

type Part = { types: string[]; long: string };

function toPlace(parts: Part[], at: LatLng): Place | undefined {
  const find = (...types: string[]) =>
    types
      .map((type) => parts.find((part) => part.types.includes(type))?.long)
      .find(Boolean) ?? '';
  const number = find('street_number');
  const route = find('route');
  if (!number || !route) return undefined;
  const city = find('locality', 'administrative_area_level_3', 'postal_town');
  return {
    ...at,
    street: `${number} ${route}`,
    area: find('neighborhood', 'sublocality_level_1', 'sublocality') || city,
    city,
  };
}

// One token covers the typing and the final choice, so Google bills one session.
let token: google.maps.places.AutocompleteSessionToken | undefined;

export async function suggest(input: string): Promise<Suggestion[]> {
  await loadGoogle();
  const { AutocompleteSuggestion, AutocompleteSessionToken } =
    google.maps.places;
  token ??= new AutocompleteSessionToken();
  const { suggestions } =
    await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input,
      sessionToken: token,
      includedRegionCodes: ['ca'],
      includedPrimaryTypes: [
        'street_address',
        'premise',
        'subpremise',
        'route',
      ],
      locationBias: { center: montreal, radius: 50000 },
      language: 'fr-CA',
      region: 'ca',
    });
  return suggestions.flatMap(({ placePrediction }) =>
    placePrediction
      ? [
          {
            id: placePrediction.placeId,
            main: placePrediction.mainText?.text ?? placePrediction.text.text,
            secondary: placePrediction.secondaryText?.text ?? '',
            pick: async () => {
              const place = placePrediction.toPlace();
              await place.fetchFields({
                fields: ['location', 'addressComponents'],
              });
              token = undefined;
              if (!place.location) return undefined;
              return toPlace(
                (place.addressComponents ?? []).map((part) => ({
                  types: part.types,
                  long: part.longText ?? '',
                })),
                place.location.toJSON(),
              );
            },
          },
        ]
      : [],
  );
}

// Finds the address for a text or for a position.
export async function locate(
  query: string | LatLng,
): Promise<Place | undefined> {
  await loadGoogle();
  const { results } = await new google.maps.Geocoder().geocode(
    typeof query === 'string'
      ? { address: query, region: 'ca' }
      : { location: query },
  );
  for (const result of results) {
    const place = toPlace(
      result.address_components.map((part) => ({
        types: part.types,
        long: part.long_name,
      })),
      typeof query === 'string' ? result.geometry.location.toJSON() : query,
    );
    if (place) return place;
  }
  return undefined;
}

// Adds the demo crew's trip: a real drive to the address from about 1.2 km away.
export async function withTrip(place: Place): Promise<Place> {
  try {
    const point = ({ lat, lng }: LatLng) => ({
      location: { latLng: { latitude: lat, longitude: lng } },
    });
    const response = await fetch(
      'https://routes.googleapis.com/directions/v2:computeRoutes',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': key ?? '',
          'X-Goog-FieldMask':
            'routes.distanceMeters,routes.polyline.geoJsonLinestring',
        },
        body: JSON.stringify({
          origin: point({ lat: place.lat + 0.006, lng: place.lng - 0.012 }),
          destination: point(place),
          travelMode: 'DRIVE',
          polylineEncoding: 'GEO_JSON_LINESTRING',
        }),
      },
    );
    if (!response.ok) return place;
    const [route] = (await response.json()).routes ?? [];
    const line: [number, number][] =
      route?.polyline?.geoJsonLinestring?.coordinates ?? [];
    if (line.length < 2) return place;
    const [lng, lat] = line[line.length - 1];
    // The drive ends on the street. Finish at the driveway when it is close.
    if (metres({ lat, lng }, place) < 80) line.push([place.lng, place.lat]);
    return {
      ...place,
      path: line.map((p) => p[0].toFixed(5) + ',' + p[1].toFixed(5)).join(' '),
      km: route.distanceMeters / 1000,
    };
  } catch {
    return place;
  }
}
