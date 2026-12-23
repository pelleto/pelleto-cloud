import Svg, { G, Path, Circle, Rect } from 'react-native-svg';
import { colors as c } from '../design/theme';

const lines = {
  Accueil: 'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
  Suivi:
    'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  Historique: 'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v6l4 2',
  Profil: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z',
  gift: 'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C1 7 7-3 12 8 17-3 23 7 12 8Z',
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  flake:
    'M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
};
export function Icon({
  name,
  color = c.cobalt,
  size = 24,
}: {
  name: keyof typeof lines;
  color?: string;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={lines[name]}
        stroke={color}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}
export function Winter({ height = 200 }: { height?: number }) {
  return (
    <Svg width="100%" height={height} viewBox="0 0 350 200">
      <Rect width="350" height="200" rx="24" fill="#DCE8FF" />
      <Circle cx="268" cy="48" r="24" fill={c.window} />
      {Array.from({ length: 29 }, (_, i) => (
        <Circle
          key={i}
          cx={14 + ((i * 101) % 320)}
          cy={12 + ((i * 37) % 106)}
          r={(i % 3) + 1}
          fill="white"
        />
      ))}
      <Path d="M0 119Q60 70 140 112T350 93V161H0Z" fill="#B4CAFF" />
      {[18, 43, 223, 309, 335].map((x, i) => (
        <G
          key={x}
          transform={`translate(${x} 140) scale(${i % 2 ? 0.95 : 0.64})`}
        >
          <Path
            d="M0-88 -19-48H-11L-27-19H-17L-30 0H30L17-19H27L11-48H19Z"
            fill={i % 2 ? c.cobalt : '#7296EE'}
          />
          <Path d="M0-88 -12-62 0-67 12-62Z" fill="white" />
        </G>
      ))}
      <Path d="M67 144V84L118 39H176L211 86V144Z" fill={c.cobalt} />
      <Path d="M67 144V84L118 39 165 84V144Z" fill="#557AEC" />
      <Path d="M145 42V25H161V42M118 39H178L221 87H165Z" fill={c.nuit} />
      <Path
        d="M59 88 118 36H179L223 85H166L118 42"
        fill="white"
        stroke="white"
        strokeWidth="8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <Path d="M86 143V103H148V143" fill={c.nuit} />
      {[109, 118, 127, 136].map((y) => (
        <Path key={y} d={`M90 ${y}h54`} stroke="#3F5AC1" strokeWidth="5" />
      ))}
      <Path d="M110 72h15v17h-15ZM176 101h20v23h-20Z" fill={c.window} />
      <Path
        d="M0 143Q33 127 80 141T212 137Q282 120 350 144V176Q350 200 326 200H24Q0 200 0 176Z"
        fill="white"
      />
      <Path
        d="M0 166Q104 148 350 163V176Q350 200 326 200H24Q0 200 0 176Z"
        fill="#CEDDFF"
      />
      <G transform="translate(141 101)">
        <Rect x="0" y="56" width="161" height="14" rx="7" fill="#9AB5F4" />
        <Path d="M4 28H62V7H94L110 31 131 35V55H4Z" fill={c.plough} />
        <Path d="M70 13H91L103 31H70Z" fill={c.nuit} />
        <Path d="M5 27H55M7 53H134" stroke={c.nuit} strokeWidth="6" />
        <Rect x="74" width="13" height="7" rx="3" fill={c.window} />
        <Path d="M123 39H131V45H123Z" fill="white" />
        {[29, 101].map((x) => (
          <G key={x}>
            <Circle cx={x} cy="54" r="15" fill={c.nuit} />
            <Circle cx={x} cy="54" r="7" fill="white" />
          </G>
        ))}
        <Path d="M136 37Q131 57 159 63L158 68H127L123 55Z" fill={c.plough} />
        <Path d="M149 59Q147 45 161 48Q176 25 188 52L201 60Z" fill="white" />
      </G>
    </Svg>
  );
}
