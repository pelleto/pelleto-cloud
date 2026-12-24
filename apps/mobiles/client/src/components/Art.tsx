import Svg, { Path } from 'react-native-svg';
import { colors as c } from '../design/theme';

const lines = {
  Accueil: 'M3 10 12 3l9 7v10H15v-7H9v7H3Z',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  Profil: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0Z',
  back: 'M15 5l-7 7 7 7',
  chevron: 'M9 5l7 7-7 7',
  down: 'M5 9l7 7 7-7',
  bell: 'M5 17h14l-2-3v-4a5 5 0 0 0-10 0v4ZM10 20h4',
  check: 'M5 12l5 5 9-10',
  flake:
    'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 3.5l3 3 3-3M9 20.5l3-3 3 3M2.8 11l4-1.2-1-4M21.2 13l-4 1.2 1 4M2.8 13l4 1.2-1 4M21.2 11l-4-1.2 1-4',
  bolt: 'M13 2 5 13.5h6L10 22l9-12h-6.5Z',
  calendar: 'M4 5.5h16V20H4ZM4 10h16M8 3v4M16 3v4',
  gift: 'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C1 7 7-3 12 8 17-3 23 7 12 8Z',
  Contrats: 'M6 3h12a1 1 0 0 1 1 1v17H5V4a1 1 0 0 1 1-1ZM9 8h6M9 12h6M9 16h4',
  Offres:
    'M12 3h8a1 1 0 0 1 1 1v8l-9 9-9-9ZM18 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  bookmark: 'M6 3h12v18l-6-5-6 5Z',
  car: 'M4 11l2-6h12l2 6M3 11h18v7H3ZM5 18v2M19 18v2M6.5 14.5h1.5M16 14.5h1.5',
  walk: 'M14.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0ZM8 12l1-4 4-1 2 4 3 1M12 7l-1 7 3 3 1 5M11 14l-3 8',
  layers: 'M12 3l9 5-9 5-9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  card: 'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20M6 15h4',
  people:
    'M12 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM2 20a6.5 6 0 0 1 13 0ZM16 4.8a3.3 3.3 0 0 1 0 6.4M17.5 14.5A6 6 0 0 1 22 20',
  share: 'M12 15V3M8 6.5 12 3l4 3.5M8 10H5v11h14V10h-3',
  search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0ZM15.5 15.5 21 21',
  half: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 3a9 9 0 0 1 0 18Z',
  close: 'M6 6l12 12M18 6 6 18',
  target:
    'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3M12 19v3M2 12h3M19 12h3M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  plow: 'M2 16V9h8V5h4l4 5v6M2 16h2m5 0h4m5 0h1M9 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM20 9q-1 6 3 10h-3',
};
// Solid versions with real cut-outs, for shapes a plain fill would hide.
const solids: Partial<Record<keyof typeof lines, string>> = {
  Contrats:
    'M7 2h10a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM8 7h8v1.7H8ZM8 11.2h8v1.7H8ZM8 15.4h5v1.7H8Z',
};
export function Icon({
  name,
  color = c.accent,
  size = 24,
  weight = 1.8,
  filled = false,
}: {
  name: keyof typeof lines;
  color?: string;
  size?: number;
  weight?: number;
  filled?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={(filled && solids[name]) || lines[name]}
        stroke={filled && solids[name] ? 'none' : color}
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={filled ? color : 'none'}
        fillRule="evenodd"
      />
    </Svg>
  );
}
