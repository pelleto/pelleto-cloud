import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { colors as c, safeBottom } from '../design/theme';
import { Icon } from './Art';
import { Avatar, Text } from './index';

export const tabs = ['Accueil', 'Contrats', 'Offres', 'Profil'] as const;
export type Tab = (typeof tabs)[number];

const PADDING = 5;

// Floating bar with icons only. The tinted pill slides to the current tab,
// and the person's picture stands for the profile.
export function TabBar({
  current,
  go,
  name,
  badges = {},
}: {
  current: Tab;
  go: (tab: Tab) => void;
  name: string;
  badges?: Partial<Record<Tab, number>>;
}) {
  const [width, setWidth] = useState(0);
  const index = tabs.indexOf(current);
  const position = useRef(new Animated.Value(index)).current;
  useEffect(() => {
    Animated.spring(position, {
      toValue: index,
      speed: 18,
      bounciness: 5,
      useNativeDriver: false,
    }).start();
  }, [index, position]);
  const item = (width - 2 - PADDING * 2) / tabs.length;
  return (
    <View
      accessibilityRole="tablist"
      style={s.bar}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
    >
      {width > 0 && (
        <Animated.View
          style={[
            s.highlight,
            {
              width: item,
              transform: [{ translateX: Animated.multiply(position, item) }],
            },
          ]}
        />
      )}
      {tabs.map((tab) => {
        const selected = tab === current;
        const badge = badges[tab];
        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityLabel={badge ? `${tab}, ${badge} en cours` : tab}
            accessibilityState={{ selected }}
            onPress={() => go(tab)}
            style={({ pressed }) => [s.item, pressed && s.pressed]}
          >
            {tab === 'Profil' ? (
              <View style={[s.ring, selected && { borderColor: c.accent }]}>
                <Avatar name={name} size={28} tinted />
              </View>
            ) : (
              <Icon
                name={tab}
                size={27}
                weight={2}
                color={selected ? c.accent : c.text}
                filled={selected}
              />
            )}
            {badge ? (
              <View style={s.badge}>
                <Text color={c.white} style={s.count}>
                  {badge}
                </Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const lift = {
  boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
} as unknown as ViewStyle;

const s = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: safeBottom(12),
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: PADDING,
    borderRadius: 29,
    borderWidth: 1,
    borderColor: c.edge,
    backgroundColor: c.bar,
    ...(Platform.OS === 'web' && lift),
  },
  highlight: {
    position: 'absolute',
    left: PADDING,
    top: PADDING,
    bottom: PADDING,
    borderRadius: 23,
    backgroundColor: c.tint,
  },
  item: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { transform: [{ scale: 0.9 }] },
  ring: {
    padding: 2,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  badge: {
    position: 'absolute',
    top: 6,
    left: '50%',
    marginLeft: 5,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E0212F',
  },
  count: { fontSize: 12, lineHeight: 15, fontWeight: '700' },
});
