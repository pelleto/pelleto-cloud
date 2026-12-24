import { ReactNode, useEffect, useRef } from 'react';
import { Animated, View, ActivityIndicator } from 'react-native';
import { Icon } from './Art';
import { Text } from './index';
import { colors as c, glass, safeTop } from '../design/theme';
import { stages } from '../lib/dispatch';
export function Fade({ children }: { children: ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.timing(opacity, {
      toValue: 1,
      duration: 230,
      useNativeDriver: false,
    });
    a.start();
    return () => a.stop();
  }, [opacity]);
  return <Animated.View style={{ opacity, gap: 20 }}>{children}</Animated.View>;
}
export function Toast({ message }: { message: string }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={[
        glass,
        {
          position: 'absolute',
          top: safeTop(8),
          alignSelf: 'center',
          borderRadius: 24,
          paddingVertical: 12,
          paddingHorizontal: 18,
        },
      ]}
    >
      <Fade>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="check" color={c.success} size={20} weight={2.8} />
          <Text variant="label">{message}</Text>
        </View>
      </Fade>
    </View>
  );
}
export function Spinner() {
  return (
    <ActivityIndicator
      color={c.accent}
      size="large"
      accessibilityLabel="Recherche en cours"
    />
  );
}
export function Skeleton() {
  const opacity = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence(
        [1, 0.4].map((toValue) =>
          Animated.timing(opacity, {
            toValue,
            duration: 650,
            useNativeDriver: false,
          }),
        ),
      ),
    );
    a.start();
    return () => a.stop();
  }, [opacity]);
  return (
    <Animated.View
      style={{ opacity, flexDirection: 'row', alignItems: 'center', gap: 14 }}
    >
      <View
        style={{
          backgroundColor: c.raised,
          width: 50,
          height: 50,
          borderRadius: 25,
        }}
      />
      <View style={{ flex: 1, gap: 10 }}>
        {[1, 0.65].map((n) => (
          <View
            key={n}
            style={{
              height: 12,
              borderRadius: 3,
              width: n === 1 ? '90%' : '60%',
              backgroundColor: c.raised,
            }}
          />
        ))}
      </View>
    </Animated.View>
  );
}
export function Timeline({ stage }: { stage: number }) {
  return (
    <View style={{ gap: 10 }}>
      {stages.map((name, i) => {
        const checked = i < stage || stage === 3;
        const active = i === stage;
        return (
          <View
            key={name}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
          >
            <View
              style={{
                width: 22,
                height: 22,
                borderRadius: 11,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: checked
                  ? '#248A3D'
                  : active
                    ? c.primary
                    : c.raised,
              }}
            >
              {checked ? (
                <Icon name="check" color={c.white} size={14} weight={3.2} />
              ) : (
                <Text variant="caption" color={active ? c.white : c.muted}>
                  {i + 1}
                </Text>
              )}
            </View>
            <Text
              style={{ fontWeight: active ? '600' : '400' }}
              color={active ? c.accent : checked ? c.text : c.muted}
            >
              {name}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
