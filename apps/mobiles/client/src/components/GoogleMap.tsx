import type { LatLng } from '../lib/place';

export type GoogleMapProps = {
  center: LatLng;
  zoom: number;
  satellite?: boolean;
  // Draggable, with onMove when a drag starts and onSettle when it stops.
  interactive?: boolean;
  onMove?: () => void;
  onSettle?: (center: LatLng) => void;
  pin?: boolean;
  path?: string;
  progress?: number;
};

// Web only for now: see GoogleMap.web.tsx.
export function GoogleMap(_props: GoogleMapProps) {
  return null;
}
