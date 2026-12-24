import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Chevron, RoundButton, Text } from '../components';
import { Icon } from '../components/Art';
import banner from '../assets/banner.webp';
import plow from '../assets/plow.webp';
import { colors as c, gutter, radius } from '../design/theme';
import type { Account } from '../lib/dispatch';
import type { Flow } from './App';
import { BlogRail } from './Blog';
import { companies } from './Order';

type Props = {
  account: Account;
  sector: string;
  live?: string;
  open: (name: Flow, subject?: string) => void;
  follow: () => void;
  notify: () => void;
  contracts: () => void;
  offers: () => void;
  toggleSaved: (id: string) => void;
};

function greeting(hour: number) {
  return hour >= 18 || hour < 5 ? 'Bonsoir' : 'Bonjour';
}

export function Home({
  account,
  sector,
  live,
  open,
  follow,
  notify,
  contracts,
  offers,
  toggleSaved,
}: Props) {
  const ready = companies.filter(
    (company) => company.available && company.zones.includes(sector),
  );
  const average = Math.round(
    ready.reduce((sum, company) => sum + company.minutes, 0) / ready.length,
  );
  const actions = [
    {
      icon: 'bolt',
      label: 'Déneigement instantané',
      onPress: () => open('estimate'),
    },
    { icon: 'calendar', label: 'Mon contrat', onPress: contracts },
    {
      icon: 'gift',
      label: 'Offrir un déneigement',
      onPress: () => open('gift'),
    },
  ] as const;
  return (
    <>
      <View style={s.top}>
        <Text style={s.wordmark}>Pelleto</Text>
        <RoundButton
          icon="bell"
          label={account.unread ? 'Notifications non lues' : 'Notifications'}
          onPress={notify}
        >
          {account.unread && <View style={s.unread} />}
        </RoundButton>
      </View>

      <View style={{ gap: 2 }}>
        <Text accessibilityRole="header" variant="h1">
          {greeting(new Date().getHours())} {account.name.split(' ')[0]} 👋
        </Text>
        <Text color={c.muted}>Prêt pour un hiver sans tracas?</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => open('address')}
        style={({ pressed }) => [s.panel, pressed && s.pressed]}
      >
        <Icon name="pin" size={26} />
        <View style={{ flex: 1 }}>
          <Text variant="caption" color={c.muted}>
            Mon adresse
          </Text>
          <Text variant="label" numberOfLines={1}>
            {account.address}, {account.place?.city ?? 'Montréal'}
          </Text>
        </View>
        <Chevron />
      </Pressable>

      <View style={s.actions}>
        {actions.map(({ icon, label, onPress }, i) => (
          <Pressable
            key={icon}
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => [
              s.action,
              i === 0 && s.main,
              pressed && s.pressed,
            ]}
          >
            <Icon
              name={icon}
              color={i === 0 ? c.white : c.accent}
              size={28}
              filled={i === 0}
            />
            <Text
              variant="caption"
              color={i === 0 ? c.white : c.text}
              style={s.actionLabel}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={live ? follow : () => open('estimate')}
        style={({ pressed }) => [s.panel, pressed && s.pressed]}
      >
        <View style={s.status} />
        <View style={{ flex: 1 }}>
          <Text variant="label">{live ?? 'Opérateurs disponibles'}</Text>
          <Text variant="caption" color={live ? c.accent : c.muted}>
            {live
              ? 'Suivre l’équipe sur la carte'
              : `En moyenne en ${average} min`}
          </Text>
        </View>
        <Image source={plow} style={s.plow} resizeMode="contain" />
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={offers}
        style={({ pressed }) => [s.banner, pressed && s.pressed]}
      >
        <Image source={banner} style={s.bannerImage} resizeMode="cover" />
        <Text variant="h2" color={c.white}>
          Offres partenaires
        </Text>
        <Text variant="caption" color="#D5D9E8">
          Contrats, sel et équipement.
        </Text>
        <View style={s.pill}>
          <Text variant="caption" color={c.black} style={{ fontWeight: '700' }}>
            Voir les offres
          </Text>
        </View>
      </Pressable>

      <View style={{ gap: 12 }}>
        <View style={s.top}>
          <Text accessibilityRole="header" variant="h2">
            Blog Pelleto
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => open('blog')}
            hitSlop={12}
          >
            <Text color={c.accent}>Voir tout</Text>
          </Pressable>
        </View>
        <BlogRail
          saved={account.saved}
          toggle={toggleSaved}
          read={(id) => open('article', id)}
        />
      </View>
    </>
  );
}

const s = StyleSheet.create({
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wordmark: {
    color: c.text,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '800',
    letterSpacing: -1,
  },
  unread: {
    position: 'absolute',
    top: 9,
    right: 11,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: c.danger,
  },
  panel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 70,
    paddingHorizontal: gutter,
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  pressed: { opacity: 0.7 },
  actions: { flexDirection: 'row', gap: 10 },
  action: {
    flex: 1,
    height: 112,
    paddingHorizontal: 6,
    gap: 10,
    borderRadius: radius.card,
    backgroundColor: c.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  main: { backgroundColor: c.primary },
  actionLabel: {
    minHeight: 36,
    textAlign: 'center',
    fontWeight: '600',
  },
  status: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: c.success,
  },
  // The picture fades into this colour, so it keeps its own dark tile.
  plow: {
    width: 84,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#161925',
  },
  banner: {
    minHeight: 148,
    padding: 18,
    gap: 4,
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: radius.card,
    backgroundColor: '#232943',
  },
  bannerImage: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '88%',
    height: '100%',
  },
  pill: {
    alignSelf: 'flex-start',
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginTop: 8,
    borderRadius: 20,
    backgroundColor: c.white,
  },
});
