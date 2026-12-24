import { memo, ReactNode, useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { colors as c } from '../design/theme';
import { routes } from '../lib/routes';
import { streets } from '../lib/streets';
import { useGoogle } from '../lib/google';
import type { Place } from '../lib/place';
import { GoogleMap } from './GoogleMap';
import { Text } from './index';

const TILE = 256;
const PADDING = 48;
const ZOOM = 16;
const fallback = 'Le Plateau-Mont-Royal';
type Point = { x: number; y: number };

// Web Mercator: converts a "longitude,latitude" pair to world pixels at a zoom level.
function project(pair: string, zoom: number): Point {
  const [lng, lat] = pair.split(',').map(Number);
  const size = TILE * 2 ** zoom;
  const sin = Math.sin((lat * Math.PI) / 180);
  return {
    x: ((lng + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
}

// Picks the zoom that fits every point, then centres them.
function frame(pairs: string[], width: number, height: number) {
  const flat = pairs.map((pair) => project(pair, ZOOM));
  const xs = flat.map((p) => p.x);
  const ys = flat.map((p) => p.y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    1,
    (width - PADDING * 2) / Math.max(right - left, 1),
    (height - PADDING * 2) / Math.max(bottom - top, 1),
  );
  // Screen position of a world point: world * scale + shift.
  const shift = {
    x: (width - (left + right) * scale) / 2,
    y: (height - (top + bottom) * scale) / 2,
  };
  return {
    scale,
    shift,
    points: flat.map((p) => ({
      x: p.x * scale + shift.x,
      y: p.y * scale + shift.y,
    })),
  };
}

const roads = [
  { name: 'minor', color: c.minor, width: 4 },
  { name: 'medium', color: c.medium, width: 7 },
  { name: 'major', color: c.major, width: 10 },
] as const;

const Ground = memo(function Ground({
  sector,
  scale,
  x,
  y,
}: {
  sector: string;
  scale: number;
  x: number;
  y: number;
}) {
  const map = streets[sector] ?? streets[fallback];
  const [ox, oy] = map.origin;
  return (
    <G
      transform={`translate(${ox * scale + x} ${oy * scale + y}) scale(${scale})`}
    >
      <Path d={map.green} fill={c.park} />
      {roads.map(({ name, color, width }) => (
        <Path
          key={name}
          d={map[name]}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </G>
  );
});

function pathOf(points: Point[]) {
  return (
    'M' + points.map((p) => p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join('L')
  );
}

// Splits the trip at the truck: its position and the streets still ahead.
function split(points: Point[], fraction: number) {
  const lengths = points
    .slice(1)
    .map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  let remaining = fraction * lengths.reduce((sum, n) => sum + n, 0);
  let i = 0;
  while (i < lengths.length - 1 && remaining >= lengths[i])
    remaining -= lengths[i++];
  const ratio = lengths[i] ? Math.min(1, remaining / lengths[i]) : 0;
  const truck = {
    x: points[i].x + (points[i + 1].x - points[i].x) * ratio,
    y: points[i].y + (points[i + 1].y - points[i].y) * ratio,
  };
  return { truck, ahead: [truck, ...points.slice(i + 1)] };
}

function Trip({ points, progress }: { points: Point[]; progress: number }) {
  const motion = useRef(new Animated.Value(progress)).current;
  const [fraction, setFraction] = useState(progress);
  useEffect(() => {
    const id = motion.addListener(({ value }) => setFraction(value));
    return () => motion.removeListener(id);
  }, [motion]);
  useEffect(() => {
    const animation = Animated.timing(motion, {
      toValue: progress,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [motion, progress]);
  const { truck, ahead } = split(points, fraction);
  const end = points[points.length - 1];
  return (
    <>
      <Path
        d={pathOf(ahead)}
        stroke={c.accent}
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
      />
      <G transform={`translate(${end.x} ${end.y})`}>
        <Rect x={-9} y={-9} width={18} height={18} rx={5} fill={c.white} />
        <Rect x={-4} y={-4} width={8} height={8} rx={2} fill={c.primary} />
      </G>
      <G transform={`translate(${truck.x} ${truck.y})`}>
        <Circle r={11} fill={c.white} />
        <Circle r={8} fill={c.primary} />
      </G>
    </>
  );
}

// Drawn street map, used when Google Maps is not available. `children` draws on top, in pixels.
function Base({
  sector,
  pairs,
  height,
  label,
  children,
}: {
  sector: string;
  pairs: string[];
  height: number;
  label: string;
  children: (points: Point[]) => ReactNode;
}) {
  const [width, setWidth] = useState(0);
  const view = width ? frame(pairs, width, height) : undefined;
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
      style={{ height, overflow: 'hidden', backgroundColor: c.ground }}
    >
      {view && (
        <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <Ground
            sector={sector}
            scale={view.scale}
            x={view.shift.x}
            y={view.shift.y}
          />
          {children(view.points)}
        </Svg>
      )}
      <Text
        variant="caption"
        color={c.muted}
        style={{ position: 'absolute', right: 8, bottom: 4, fontSize: 10 }}
      >
        © OpenStreetMap
      </Text>
    </View>
  );
}

function pairsOf(sector: string) {
  return (routes[sector] ?? routes[fallback]).split(' ');
}

export function MapView({
  progress,
  sector,
  place,
}: {
  progress: number;
  sector: string;
  place?: Place;
}) {
  const google = useGoogle();
  if (place?.path && google !== 'failed')
    return (
      <View style={{ height: 340, backgroundColor: c.ground }}>
        {google === 'ready' && (
          <GoogleMap
            center={place}
            zoom={15}
            path={place.path}
            progress={Math.max(0, Math.min(progress, 1))}
          />
        )}
      </View>
    );
  return (
    <Base
      sector={sector}
      pairs={pairsOf(sector)}
      height={340}
      label={`Trajet de l’équipe, ${sector}, ${Math.round(progress * 100)} % parcouru`}
    >
      {(points) => (
        <Trip points={points} progress={Math.max(0, Math.min(progress, 1))} />
      )}
    </Base>
  );
}

export function LocationMap({
  sector,
  place,
}: {
  sector: string;
  place?: Place;
}) {
  const google = useGoogle();
  if (place && google !== 'failed')
    return (
      <View style={{ height: 150, backgroundColor: c.ground }}>
        {google === 'ready' && <GoogleMap pin center={place} zoom={17} />}
      </View>
    );
  return (
    <Base
      sector={sector}
      pairs={pairsOf(sector).slice(-1)}
      height={150}
      label={'Carte du secteur ' + sector}
    >
      {([{ x, y }]) => (
        <G transform={`translate(${x} ${y})`}>
          <Circle
            r={44}
            fill={c.primary}
            fillOpacity={0.25}
            stroke={c.accent}
            strokeOpacity={0.5}
          />
          <Path
            d="M0 14C-4 7-14 0-14-10a14 14 0 1 1 28 0C14 0 4 7 0 14Z"
            fill={c.primary}
            stroke={c.white}
            strokeWidth={2.5}
          />
          <Circle cy={-10} r={4.5} fill={c.white} />
        </G>
      )}
    </Base>
  );
}
