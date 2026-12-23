import { ReactNode, useEffect, useRef } from 'react';
import { Animated, View, ActivityIndicator } from 'react-native';
import { Text } from './index';
import { colors as c } from '../design/theme';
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
  return <Animated.View style={{ opacity, gap: 18 }}>{children}</Animated.View>;
}
export function Toast({ message }: { message: string }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={{
        position: 'absolute',
        bottom: 84,
        alignSelf: 'center',
        backgroundColor: c.nuit,
        borderRadius: 24,
        paddingVertical: 12,
        paddingHorizontal: 18,
      }}
    >
      <Fade>
        <Text color="white" variant="label">
          ✓ {message}
        </Text>
      </Fade>
    </View>
  );
}
export function Spinner() {
  return (
    <ActivityIndicator
      color={c.cobalt}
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
          backgroundColor: c.frost,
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
              height: 14,
              borderRadius: 8,
              width: n === 1 ? '90%' : '60%',
              backgroundColor: c.frost,
            }}
          />
        ))}
      </View>
    </Animated.View>
  );
}
export function Timeline({ stage }: { stage: number }) {
  return (
    <View style={{ gap: 6 }}>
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
                  ? '#087459'
                  : active
                    ? c.cobalt
                    : c.frost,
              }}
            >
              <Text
                variant="caption"
                color={checked || active ? 'white' : c.muted}
              >
                {checked ? '✓' : i + 1}
              </Text>
            </View>
            <Text
              variant={active ? 'label' : 'caption'}
              color={active ? c.cobalt : checked ? c.ink : c.muted}
            >
              {name}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
