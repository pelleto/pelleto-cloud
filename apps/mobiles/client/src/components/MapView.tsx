import { memo, useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as Label } from 'react-native-svg';
import { colors as c, radius } from '../design/theme';

// Road centres in the unrotated neighbourhood, in SVG units.
const route = [
  [53, 173],
  [106, 173],
  [106, 119],
  [218, 119],
  [218, 78],
  [286, 78],
];
const segments = route.slice(1).map(([x, y], i) => {
  const [startX, startY] = route[i];
  const dx = x - startX;
  const dy = y - startY;
  return { startX, startY, dx, dy, length: Math.hypot(dx, dy) };
});
const length = segments.reduce((sum, s) => sum + s.length, 0);
const line = 'M' + route.map(([x, y]) => x + ' ' + y).join('L');
const streets = [
  'M-50 32H420 M-50 78H420 M-50 214H420 M-50 263H420 M-50 -13H420',
  'M-12 -50V320 M53 -50V320 M106 -50V320 M162 -50V32 M162 119V320 M270 -50V320 M322 -50V320 M377 -50V320',
  'M-50 119H420 M-50 173H420 M218 -50V320',
  'M-30 22Q21 24 45 55L88 109Q96 119 106 119 M270 263Q322 215 420 208',
];
const widths = [8, 7, 13, 10];
const labels: Record<string, string[]> = {
  Verdun: ['Rue Wellington', 'Rue de Verdun', 'Rue Galt', 'Parc Willibrord'],
  Rosemont: ['Rue Beaubien', 'Rue Masson', '9ᵉ Avenue', 'Parc Molson'],
};

const Neighbourhood = memo(function Neighbourhood({
  sector,
}: {
  sector: string;
}) {
  const [avenue, road, side, park] = labels[sector] ?? [
    'Av. du Mont-Royal',
    'Rue Rachel',
    'Rue Saint-Denis',
    'Parc La Fontaine',
  ];
  return (
    <>
      <Rect x={-60} y={-60} width={500} height={400} fill="#E8EBF1" />
      {/* Narrow rear lanes and pairs of terraced buildings. */}
      {[-12, 53, 106, 162, 218, 270, 322].map((x, i) => (
        <G key={x} transform={`translate(${x + (i === 4 ? 9 : 7)} 0)`}>
          <Path d="M19 -30V310" stroke="#F9FAFC" strokeWidth={3} />
          {[-13, 32, 78, 119, 173, 214, 263].map((y, j) => (
            <Path
              key={y}
              transform={`translate(0 ${y + 9})`}
              fill={(i + j) % 3 ? '#D9DFE8' : '#D4DCE7'}
              d={
                (i + j) % 2
                  ? 'M0 0h14v8H0z M0 10h10v14H0z M25 0h11v14H25z M23 16h13v7H23z'
                  : 'M0 0h10v23H0z M24 0h12v6H24z M26 8h10v15H26z'
              }
            />
          ))}
        </G>
      ))}
      <Path
        d="M106 32H218V119H106Z M270 173H377V214H270Z M-12 214H53V263H-12Z"
        fill="#BDE6D1"
      />
      <Path
        d="M106 37Q136 92 211 114M108 112Q142 81 213 38M272 210L320 180L374 209"
        fill="none"
        stroke="#ECF7E9"
        strokeWidth={4}
      />
      <Path
        d="M120 42Q126 34 139 44T165 49Q184 39 190 51T163 62Q123 67 120 42"
        fill="#83CBEF"
      />
      {[118, 137, 187, 202, 284, 307, 349, 364].map((x, i) => (
        <Circle
          key={x}
          cx={x}
          cy={(i < 4 ? 96 : 188) + (i % 2) * 6}
          r={5 + (i % 3)}
          fill="#90CDAF"
        />
      ))}
      {['#D2D9E5', c.white].map((color, i) => (
        <G key={color} fill="none" stroke={color}>
          {streets.map((d, j) => (
            <Path key={d} d={d} strokeWidth={widths[j] + (i ? 0 : 2)} />
          ))}
        </G>
      ))}
      <Path d="M214 -60V320 M222 -60V320" stroke="#FFE6AA" strokeWidth={2} />
      <Path
        d="M30 152L84 97H188V50H302L345 93V148L247 195H30Z"
        fill={c.cobalt}
        fillOpacity={0.055}
        stroke="#7893E4"
        strokeDasharray="5 4"
        strokeWidth={1.4}
      />
      <G fontSize={10} fontWeight="600" fill="#50637C" textAnchor="middle">
        <Label x={162} y={81} fill="#276649">
          {park}
        </Label>
        <Label x={163} y={176.5}>
          {avenue}
        </Label>
        <Label x={286} y={122.5}>
          {road}
        </Label>
        <Label transform="translate(221 229) rotate(-90)">{side}</Label>
      </G>
      <Path
        d={line}
        fill="none"
        stroke={c.white}
        strokeWidth={10}
        strokeLinejoin="round"
      />
      <Path
        d={line}
        fill="none"
        stroke={c.cobalt}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {[
        [53, 173],
        [106, 119],
        [218, 119],
      ].map(([x, y], i) => (
        <Circle
          key={x}
          cx={x}
          cy={y}
          r={i ? 4 : 6}
          stroke={c.nuit}
          strokeWidth={2.5}
          fill={c.white}
        />
      ))}
      <G transform="translate(286 78) rotate(12)">
        <Path
          d="M0 0Q-16 -16 -16 -25A16 16 0 1 1 16 -25Q16 -16 0 0Z"
          stroke="white"
          strokeWidth={2.5}
          fill={c.plough}
        />
        <Path d="M-9 -26L0 -34L9 -26V-18H3V-24H-3V-18H-9Z" fill={c.white} />
      </G>
    </>
  );
});

function Truck({ progress }: { progress: number }) {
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

  let remaining = fraction * length;
  let index = 0;
  while (index < segments.length - 1 && remaining >= segments[index].length) {
    remaining -= segments[index++].length;
  }
  const s = segments[index];
  const x = s.startX + (s.dx * remaining) / s.length;
  const y = s.startY + (s.dy * remaining) / s.length;
  const heading = (Math.atan2(s.dy, s.dx) * 180) / Math.PI;
  return (
    <>
      <Path
        d={line}
        stroke="#819AF4"
        strokeWidth={5}
        strokeLinejoin="round"
        strokeDasharray={[fraction * length, length + 1]}
        fill="none"
      />
      <G transform={`translate(${x} ${y}) rotate(${heading})`}>
        <Circle r={27} fill={c.cobalt} opacity={0.13} />
        <Path
          d="M13 -12L27 0L13 12"
          fill={c.cobalt}
          stroke="white"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Circle r={18} fill={c.cobalt} stroke="white" strokeWidth={2.5} />
        <Path d="M-12 -4H-3V-9H5L10 -1V5H-12Z" fill="white" />
        <Path d="M0 -7H4L7 -2H0Z" fill={c.window} />
        <Path d="M11 0L14 7H9Z" fill={c.plough} />
        {[-7, 5].map((cx) => (
          <Circle
            key={cx}
            cx={cx}
            cy={5}
            r={3}
            stroke="white"
            strokeWidth={1.3}
            fill={c.nuit}
          />
        ))}
      </G>
    </>
  );
}

export function MapView({
  progress,
  sector,
}: {
  progress: number;
  sector: string;
}) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Trajet simulé · ${sector} · ${Math.round(progress * 100)} % parcouru`}
      style={{
        width: '100%',
        aspectRatio: 360 / 252,
        borderRadius: radius.card,
        overflow: 'hidden',
        backgroundColor: c.frost,
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 360 252">
        <G transform="rotate(-12 180 126)">
          <Neighbourhood sector={sector} />
          <Truck progress={Math.max(0, Math.min(progress, 1))} />
        </G>
        <G transform="translate(331 28)">
          <Circle r={16} fill="white" />
          <Path d="M0 -11L7 8L0 5L-7 8Z" fill={c.nuit} />
          <Path d="M0 -11L7 8L0 5Z" fill={c.plough} />
        </G>
      </Svg>
    </View>
  );
}
