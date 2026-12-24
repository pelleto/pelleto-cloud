/// <reference types="google.maps" />
import { useEffect, useRef } from 'react';
import { useScheme } from '../design/appearance';
import { colors as c, palettes } from '../design/theme';
import type { LatLng } from '../lib/place';
import type { GoogleMapProps } from './GoogleMap';

const paint = (
  featureType: string,
  elementType: string,
  color: string,
): google.maps.MapTypeStyle => ({
  featureType,
  elementType,
  stylers: [{ color }],
});
const base = {
  dark: [
    paint('all', 'geometry', '#151A33'),
    paint('all', 'labels.text.fill', '#9AA5D6'),
    paint('all', 'labels.text.stroke', '#10142A'),
    paint('landscape.man_made', 'geometry', '#1A2040'),
    paint('poi.park', 'geometry', '#1C2A3F'),
    paint('road', 'geometry', '#2F3866'),
    paint('road.arterial', 'geometry', '#3D4880'),
    paint('road.highway', 'geometry', '#4F5CA0'),
    paint('water', 'geometry', '#0B1230'),
  ],
  light: [
    paint('all', 'geometry', '#F1F0F5'),
    paint('all', 'labels.text.fill', '#5F6072'),
    paint('all', 'labels.text.stroke', '#FFFFFF'),
    paint('landscape.man_made', 'geometry', '#EAE9F0'),
    paint('poi.park', 'geometry', '#CFE8CF'),
    paint('road', 'geometry', '#FFFFFF'),
    paint('road.arterial', 'geometry', '#FFFFFF'),
    paint('road.highway', 'geometry', '#D9D3FA'),
    paint('water', 'geometry', '#B9D9F5'),
  ],
};
const quiet: google.maps.MapTypeStyle[] = [
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'transit',
    stylers: [{ visibility: 'off' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.icon',
    stylers: [{ visibility: 'off' }],
  },
];

const drop = 'M0 0C-4-7-14-14-14-24a14 14 0 1 1 28 0C14-14 4-7 0 0Z';

function pointsOf(path: string): LatLng[] {
  return path.split(' ').map((pair) => {
    const [lng, lat] = pair.split(',').map(Number);
    return { lat, lng };
  });
}

// Splits the trip at a fraction: where the truck is and the streets still ahead.
function ahead(points: LatLng[], fraction: number): LatLng[] {
  const scale = Math.cos((points[0].lat * Math.PI) / 180);
  const lengths = points
    .slice(1)
    .map((p, i) =>
      Math.hypot(p.lat - points[i].lat, (p.lng - points[i].lng) * scale),
    );
  let left = fraction * lengths.reduce((sum, n) => sum + n, 0);
  let i = 0;
  while (i < lengths.length - 1 && left >= lengths[i]) left -= lengths[i++];
  const ratio = lengths[i] ? Math.min(1, left / lengths[i]) : 1;
  const [a, b] = [points[i], points[i + 1]];
  return [
    {
      lat: a.lat + (b.lat - a.lat) * ratio,
      lng: a.lng + (b.lng - a.lng) * ratio,
    },
    ...points.slice(i + 1),
  ];
}

// Render only once useGoogle() says 'ready'.
export function GoogleMap({
  center,
  zoom,
  satellite = false,
  interactive = false,
  onMove,
  onSettle,
  pin = false,
  path,
  progress = 0,
}: GoogleMapProps) {
  const scheme = useScheme();
  const styles = [...base[scheme], ...quiet];
  const { accent, ground } = palettes[scheme];
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map>(null);
  const line = useRef<google.maps.Polyline>(null);
  const truck = useRef<google.maps.Marker>(null);
  const shown = useRef(progress);
  const events = useRef({ onMove, onSettle });
  events.current = { onMove, onSettle };

  useEffect(() => {
    if (!box.current) return;
    const view = new google.maps.Map(box.current, {
      center,
      zoom,
      styles,
      backgroundColor: ground,
      disableDefaultUI: true,
      clickableIcons: false,
      keyboardShortcuts: false,
      gestureHandling: interactive ? 'greedy' : 'none',
    });
    map.current = view;
    let dragged = false;
    view.addListener('dragstart', () => {
      dragged = true;
      events.current.onMove?.();
    });
    view.addListener('idle', () => {
      const at = view.getCenter();
      if (dragged && at) events.current.onSettle?.(at.toJSON());
      dragged = false;
    });
    return () => google.maps.event.clearInstanceListeners(view);
    // The map is created once. The effects below keep it in step.
  }, []);

  useEffect(() => {
    if (path) return;
    map.current?.setZoom(zoom);
    map.current?.panTo(center);
  }, [center.lat, center.lng, zoom, path]);

  useEffect(() => {
    map.current?.setOptions({ styles });
    line.current?.setOptions({ strokeColor: accent });
  }, [scheme]);

  useEffect(() => {
    map.current?.setMapTypeId(satellite ? 'hybrid' : 'roadmap');
  }, [satellite]);

  useEffect(() => {
    if (!pin || !map.current) return;
    const marker = new google.maps.Marker({
      map: map.current,
      position: center,
      icon: {
        path: drop,
        fillColor: c.primary,
        fillOpacity: 1,
        strokeColor: c.white,
        strokeWeight: 2.5,
      },
    });
    return () => marker.setMap(null);
  }, [pin, center.lat, center.lng]);

  useEffect(() => {
    if (!path || !map.current) return;
    const points = pointsOf(path);
    const bounds = new google.maps.LatLngBounds();
    points.forEach((point) => bounds.extend(point));
    map.current.fitBounds(bounds, 48);
    const rest = ahead(points, shown.current);
    line.current = new google.maps.Polyline({
      map: map.current,
      path: rest,
      strokeColor: accent,
      strokeWeight: 6,
    });
    const circle = (scale: number, color: string) => ({
      path: google.maps.SymbolPath.CIRCLE,
      scale,
      fillColor: color,
      fillOpacity: 1,
      strokeColor: c.white,
      strokeWeight: 3,
    });
    const end = new google.maps.Marker({
      map: map.current,
      position: points[points.length - 1],
      icon: {
        path: drop,
        fillColor: c.primary,
        fillOpacity: 1,
        strokeColor: c.white,
        strokeWeight: 2.5,
      },
    });
    truck.current = new google.maps.Marker({
      map: map.current,
      position: rest[0],
      icon: circle(9, c.primary),
      zIndex: 2,
    });
    return () => {
      line.current?.setMap(null);
      truck.current?.setMap(null);
      end.setMap(null);
    };
  }, [path]);

  // Glides to each new position instead of jumping.
  useEffect(() => {
    if (!path) return;
    const points = pointsOf(path);
    const from = shown.current;
    const start = performance.now();
    let id = 0;
    function step(now: number) {
      const t = Math.min(1, (now - start) / 500);
      shown.current = from + (progress - from) * t;
      const rest = ahead(points, shown.current);
      line.current?.setPath(rest);
      truck.current?.setPosition(rest[0]);
      if (t < 1) id = requestAnimationFrame(step);
    }
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [progress, path]);

  return <div ref={box} style={{ width: '100%', height: '100%' }} />;
}
