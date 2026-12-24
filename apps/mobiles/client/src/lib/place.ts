export type LatLng = { lat: number; lng: number };

export type Place = LatLng & {
  // Door number and street, as shown across the app.
  street: string;
  area: string;
  city: string;
  // Demo trip to this address, as "longitude,latitude" points along real streets.
  path?: string;
  km?: number;
};

export const montreal: LatLng = { lat: 45.5231, lng: -73.5817 };

// Example companies only cover these areas. Any address is matched to the closest one.
const sectors = {
  'Le Plateau-Mont-Royal': { lat: 45.5232, lng: -73.5817 },
  Rosemont: { lat: 45.5485, lng: -73.5817 },
  Verdun: { lat: 45.4585, lng: -73.5712 },
};

export function metres(a: LatLng, b: LatLng) {
  const rad = Math.PI / 180;
  const x = (b.lng - a.lng) * rad * Math.cos(((a.lat + b.lat) / 2) * rad);
  const y = (b.lat - a.lat) * rad;
  return Math.hypot(x, y) * 6371000;
}

export function sectorOf(street: string, place?: Place) {
  if (place)
    return Object.entries(sectors).sort(
      (a, b) => metres(place, a[1]) - metres(place, b[1]),
    )[0][0];
  if (/beaubien|masson|rosemont/i.test(street)) return 'Rosemont';
  if (/wellington|verdun/i.test(street)) return 'Verdun';
  return 'Le Plateau-Mont-Royal';
}

export function areaOf(street: string, place?: Place) {
  if (!place) return sectorOf(street) + ', Montréal';
  return place.area && place.area !== place.city
    ? `${place.area}, ${place.city}`
    : place.city;
}
