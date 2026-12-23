import { useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Card, Text } from '../components';
import { Icon } from '../components/Art';
import { colors as c, radius, typography } from '../design/theme';
import type { Flow } from './App';
import { CAMPAIGN_ENABLED } from './Invite';
import { companies, CompanyMark, money, type Company } from './Order';

type Props = {
  address: string;
  sector: string;
  live?: string;
  open: (name: Flow, company?: string) => void;
  editAddress?: (draft: string) => void;
  follow: () => void;
  unread: boolean;
  notify: () => void;
};

const paths = {
  bell: 'M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4ZM10 21q2 2 4 0M12 3V1',
  shop: 'M3 9l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 13v8h14v-8M10 21v-6h4v6',
  people:
    'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20a6 6 0 0 1 12 0M15 4a4 4 0 0 1 0 8M17 14q5 1 5 6',
  ticket: 'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  down: 'M5 9l7 7 7-7',
  clear: 'M6 6l12 12M18 6 6 18',
};
function Glyph({
  name,
  size = 24,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={paths[name]}
        stroke={c.nuit}
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

function Snowfall() {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 180 166"
      preserveAspectRatio="xMaxYMax meet"
    >
      <Circle cx={122} cy={94} r={83} fill="#4365EF" />
      <Circle cx={132} cy={46} r={20} fill={c.window} />
      {Array.from({ length: 25 }, (_, i) => (
        <Circle
          key={i}
          cx={10 + ((i * 49) % 170)}
          cy={8 + ((i * 23) % 93)}
          r={1 + (i % 3) * 0.65}
          fill="white"
        />
      ))}
      <Path d="M27 126L97 55l26 27 30-21 27 27v78H32Z" fill="#91B3FF" />
      <Path d="M69 84l28-29 26 27-21-10-7 6-7-6Z" fill="white" />
      {[52, 151, 174].map((x, i) => (
        <G
          key={x}
          transform={`translate(${x} 136) scale(${[0.7, 0.92, 1.25][i]})`}
        >
          <Path
            d="M0-72l-15 32h7l-16 24h9L-29 0h58L15-16h9L8-40h7Z"
            fill={c.nuit}
          />
          <Path d="M0-72l-9 19 10-4 8 4Z" fill={c.white} />
        </G>
      ))}
      <Path d="M0 166q32-56 106-44 30 7 74-2v46Z" fill="#DAE7FF" />
      <Path d="M0 166q72-31 180-12v12" fill={c.white} />
      <G transform="translate(14 86)">
        <Rect x={17} y={56} width={133} height={9} rx={5} fill="#9DBBEE" />
        <Path d="M15 24h52V5h31l16 22 21 3v18H15Z" fill={c.plough} />
        <Path
          d="M75 11h19l10 15H75ZM15 23h48v5H15ZM16 44h120v6H16Z"
          fill={c.nuit}
        />
        <Rect x={79} y={-1} width={12} height={6} rx={2} fill={c.window} />
        <Path d="M127 33h8v6h-8z" fill="white" />
        {[39, 106].map((x) => (
          <G key={x}>
            <Circle cx={x} cy={48} r={14} fill={c.nuit} />
            <Circle cx={x} cy={48} r={6} fill="white" />
          </G>
        ))}
        <Path d="M140 30q-4 19 17 25v6h-28l-6-14Z" fill={c.plough} />
        <Path d="M145 48q1-13 12-10 3-14 19-7v22Z" fill="white" />
      </G>
    </Svg>
  );
}

const actions = [
  ['estimate', 'Déneiger maintenant', 'flake'],
  ['partners', 'Entreprises', 'shop'],
  ['gift', 'Offrir', 'gift'],
  ['invite', 'Parrainage', 'people'],
  ['campaign', 'Loterie', 'ticket'],
] as const;
const filters = [
  'Disponible maintenant',
  'Mieux notés',
  'Moins de 30 min',
  'Mon secteur',
  'Prix ↑',
] as const;
type Filter = (typeof filters)[number];
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

function Shelf({
  title,
  items,
  open,
}: {
  title: string;
  items: Company[];
  open: Props['open'];
}) {
  const ref = useRef<ScrollView>(null);
  const offset = useRef(244);
  return (
    <View style={{ gap: 4 }}>
      <View style={s.row}>
        <Text accessibilityRole="header" style={{ flex: 1 }} variant="h2">
          {title}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Toutes les entreprises"
          onPress={() => open('partners')}
          style={s.touch}
        >
          <Text variant="label" color={c.cobalt}>
            Tout voir
          </Text>
        </Pressable>
        {Platform.OS === 'web' && items.length > 1 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Défiler les entreprises"
            style={s.touch}
            onPress={() =>
              ref.current?.scrollTo({ x: offset.current, animated: true })
            }
          >
            <Icon name="arrow" size={21} />
          </Pressable>
        )}
      </View>
      <ScrollView
        ref={ref}
        horizontal
        style={s.bleed}
        contentContainerStyle={s.rail}
        showsHorizontalScrollIndicator={false}
        snapToInterval={244}
        decelerationRate="fast"
        keyboardShouldPersistTaps="handled"
        onScroll={({
          nativeEvent: { contentOffset, contentSize, layoutMeasurement },
        }) => {
          offset.current =
            contentOffset.x + layoutMeasurement.width >= contentSize.width - 1
              ? 0
              : contentOffset.x + 244;
        }}
      >
        {items.map((p) => (
          <Card
            key={p.name}
            style={s.company}
            onPress={() => open('detail', p.name)}
          >
            <View style={s.row}>
              <CompanyMark partner={p} />
              <View style={{ flex: 1 }}>
                {p.promo ? (
                  <View style={s.promo}>
                    <Text variant="caption" color="#8B350C">
                      {p.promo}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Icon name="arrow" size={18} />
            </View>
            <View style={{ gap: 3 }}>
              <Text variant="title">{p.name}</Text>
              <View style={[s.row, { gap: 5 }]}>
                <Svg width={15} height={15} viewBox="0 0 20 20">
                  <Path
                    d="M10 0l3 6.5 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1Z"
                    fill="#EE9810"
                  />
                </Svg>
                <Text variant="caption">
                  {p.rating.toFixed(1).replace('.', ',')} ({p.count})
                </Text>
                <Text variant="caption" color="#4F607A">
                  · {p.available ? p.minutes + ' min' : 'Sur réservation'}
                </Text>
              </View>
            </View>
            <Text variant="caption" color={c.cobalt}>
              Dès {money(p.plans[0].price)} / saison
            </Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

export function Home({
  address,
  sector,
  live,
  open,
  editAddress,
  follow,
  unread,
  notify,
}: Props) {
  const [active, setActive] = useState<Filter[]>(['Mon secteur']);
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const draft = /^\d/.test(term) ? query.trim() : '';
  function chooseAddress() {
    if (draft && editAddress) editAddress(draft);
    else open('address');
  }
  const results = companies.filter(
    (p) =>
      (!active.includes('Mon secteur') || p.zones.includes(sector)) &&
      (!active.includes('Disponible maintenant') || p.available) &&
      (!active.includes('Moins de 30 min') ||
        (p.available && p.minutes < 30)) &&
      normalize([p.name, ...p.zones].join(' ')).includes(term),
  );
  const rated = [...results].sort(
    (a, b) => b.rating - a.rating || b.count - a.count,
  );
  const priced = [...results].sort(
    (a, b) => a.plans[0].price - b.plans[0].price,
  );
  const byRating = active.includes('Mieux notés');
  const byPrice = active.includes('Prix ↑');
  return (
    <>
      <View style={s.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={'Modifier l’adresse, ' + address}
          style={[s.row, { flex: 1, minHeight: 44 }]}
          onPress={() => open('address')}
        >
          <Icon name="Suivi" size={26} />
          <View style={{ flexShrink: 1 }}>
            <Text variant="caption" color={c.cobalt}>
              {sector}
            </Text>
            <Text variant="title" numberOfLines={1}>
              {address}
            </Text>
          </View>
          <Glyph name="down" size={17} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={
            unread ? 'Notifications non lues' : 'Notifications'
          }
          onPress={notify}
          style={[s.touch, s.bell]}
        >
          <Glyph name="bell" />
          {unread && <View style={s.dot} />}
        </Pressable>
      </View>
      {live && (
        <Card
          style={[
            s.row,
            { padding: 14, borderWidth: 1, borderColor: c.cobalt },
          ]}
          onPress={follow}
        >
          <Icon name="Suivi" />
          <Text variant="label" style={{ flex: 1 }}>
            {live}
          </Text>
          <Text variant="label" style={s.follow} color={c.white}>
            Suivre
          </Text>
        </Card>
      )}
      <Pressable
        accessibilityRole="button"
        onPress={() => open('partners')}
        style={({ pressed }) => [s.hero, pressed && { opacity: 0.88 }]}
      >
        <View style={s.art}>
          <Snowfall />
        </View>
        <View style={{ width: '61%', gap: 7 }}>
          <Text variant="caption" color={c.frost}>
            SAISON 2026–2027
          </Text>
          <Text variant="h2" color={c.white}>
            Prêt pour la prochaine bordée?
          </Text>
          <View style={[s.row, s.cta]}>
            <Text variant="caption" color={c.nuit}>
              Choisir mon équipe
            </Text>
            <Icon name="arrow" size={16} />
          </View>
        </View>
      </Pressable>
      <ScrollView
        horizontal
        style={s.bleed}
        showsHorizontalScrollIndicator={Platform.OS === 'web'}
        contentContainerStyle={[
          s.rail,
          { justifyContent: 'space-between', flexGrow: 1, gap: 4 },
        ]}
      >
        {actions.map(([page, label, icon]) =>
          page === 'campaign' && !CAMPAIGN_ENABLED ? null : (
            <Pressable
              key={page}
              accessibilityRole="button"
              onPress={() => open(page)}
              style={({ pressed }) => [s.action, pressed && { opacity: 0.65 }]}
            >
              <View
                style={[
                  s.circle,
                  {
                    backgroundColor:
                      page === 'estimate'
                        ? c.cobalt
                        : page === 'gift'
                          ? '#FFE5D7'
                          : c.frost,
                  },
                ]}
              >
                {icon === 'flake' || icon === 'gift' ? (
                  <Icon
                    name={icon}
                    size={27}
                    color={icon === 'flake' ? c.white : '#A53B10'}
                  />
                ) : (
                  <Glyph name={icon} size={27} />
                )}
              </View>
              <Text variant="caption" style={{ textAlign: 'center' }}>
                {label}
              </Text>
            </Pressable>
          ),
        )}
      </ScrollView>
      <View style={{ gap: 10 }}>
        <View style={[s.row, s.search]}>
          <Glyph name="search" size={21} />
          <TextInput
            accessibilityLabel="Rechercher une entreprise ou une adresse"
            style={s.input}
            placeholder="Rechercher une entreprise, une adresse…"
            placeholderTextColor="#536484"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={draft ? chooseAddress : undefined}
            returnKeyType="search"
          />
          {query !== '' && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Effacer la recherche"
              style={s.touch}
              onPress={() => setQuery('')}
            >
              <Glyph name="clear" size={18} />
            </Pressable>
          )}
        </View>
        {term !== '' && (
          <Pressable
            accessibilityRole="button"
            style={[s.row, { minHeight: 44 }]}
            onPress={chooseAddress}
          >
            <Icon name="Suivi" size={20} />
            <Text style={{ flex: 1 }} variant="label" color={c.cobalt}>
              {draft
                ? 'Confirmer cette adresse · ' + draft
                : 'Changer d’adresse · ' + address}
            </Text>
            <Icon name="arrow" size={18} />
          </Pressable>
        )}
        <ScrollView
          horizontal
          style={s.bleed}
          showsHorizontalScrollIndicator={Platform.OS === 'web'}
          contentContainerStyle={[s.rail, { gap: 7 }]}
          keyboardShouldPersistTaps="handled"
        >
          {filters.map((f) => {
            const selected = active.includes(f);
            return (
              <Pressable
                key={f}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[s.touch, s.chip, selected && s.selected]}
                onPress={() => {
                  const next = active.filter(
                    (v) =>
                      v !== f &&
                      !(v === 'Prix ↑' && f === 'Mieux notés') &&
                      !(f === 'Prix ↑' && v === 'Mieux notés'),
                  );
                  setActive(selected ? next : [...next, f]);
                }}
              >
                <Text variant="caption" color={selected ? c.white : c.nuit}>
                  {selected ? '✓ ' : ''}
                  {f}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        {draft ? null : results.length === 0 ? (
          <Card>
            <Text variant="title">Aucune équipe trouvée</Text>
            <Pressable
              accessibilityRole="button"
              style={s.touch}
              onPress={() => {
                setActive([]);
                setQuery('');
              }}
            >
              <Text variant="label" color={c.cobalt}>
                Voir toutes les équipes
              </Text>
            </Pressable>
          </Card>
        ) : (
          <>
            <Shelf
              title={
                byRating
                  ? 'Mieux notés'
                  : byPrice
                    ? 'Prix croissants'
                    : term
                      ? 'Résultats'
                      : active.includes('Mon secteur')
                        ? 'À proximité'
                        : 'À Montréal'
              }
              items={byRating ? rated : byPrice ? priced : results}
              open={open}
            />
            {results.length > 1 && !term && (
              <Shelf
                title={byRating ? 'Petits prix' : 'Les mieux notés'}
                items={(byRating ? priced : rated).slice(0, 3)}
                open={open}
              />
            )}
          </>
        )}
      </View>
    </>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  touch: {
    minHeight: 44,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bell: {
    backgroundColor: c.white,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: c.border,
  },
  dot: {
    position: 'absolute',
    width: 13,
    height: 13,
    borderRadius: 7,
    right: 7,
    top: 6,
    backgroundColor: c.orange,
    borderWidth: 2,
    borderColor: c.white,
  },
  follow: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: c.cobalt,
    borderRadius: radius.pill,
  },
  hero: {
    backgroundColor: c.cobalt,
    borderRadius: radius.card,
    overflow: 'hidden',
    padding: 17,
    minHeight: 160,
    justifyContent: 'center',
  },
  art: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: '48%',
    height: '100%',
  },
  cta: {
    backgroundColor: c.white,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 5,
    marginTop: 5,
  },
  bleed: { marginHorizontal: -20 },
  rail: { paddingHorizontal: 20, gap: 12 },
  action: { alignItems: 'center', width: 82, gap: 6 },
  circle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  search: {
    backgroundColor: c.white,
    borderWidth: 1,
    borderColor: '#D3DBF0',
    borderRadius: radius.pill,
    paddingLeft: 15,
    paddingRight: 6,
  },
  input: { ...typography.caption, color: c.nuit, minHeight: 46, flex: 1 },
  chip: {
    borderWidth: 1,
    borderColor: '#D3DBF0',
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    backgroundColor: c.white,
  },
  selected: { borderColor: c.nuit, backgroundColor: c.nuit },
  company: {
    width: 232,
    padding: 15,
    borderWidth: 1,
    borderColor: c.border,
    gap: 10,
    shadowOpacity: 0.025,
  },
  promo: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFE7D8',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
});
