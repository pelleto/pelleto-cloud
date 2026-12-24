import { ReactNode, useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Easing,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { colors as c, gutter, safeBottom } from '../design/theme';
import { RoundButton, Text } from './index';
import { Overlay } from './Overlay';

const HIDDEN = 900;

// iOS bottom sheet: drag it down, tap outside or press the cross to close it.
export function Sheet({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const y = useRef(new Animated.Value(HIDDEN)).current;
  const onClose = useRef(close);
  onClose.current = close;
  function move(toValue: number, done?: () => void) {
    Animated.timing(y, {
      toValue,
      duration: toValue ? 260 : 400,
      easing: Easing.bezier(0.32, 0.72, 0, 1),
      useNativeDriver: false,
    }).start(done);
  }
  const dismiss = () => move(HIDDEN, () => onClose.current());
  useEffect(() => move(0), []);
  const drag = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dy }) => dy > 4,
        onPanResponderMove: (_, { dy }) => y.setValue(Math.max(0, dy)),
        onPanResponderRelease: (_, { dy, vy }) =>
          dy > 120 || vy > 0.6 ? dismiss() : move(0),
        onPanResponderTerminate: () => move(0),
      }),
    [],
  );
  return (
    <Overlay close={dismiss}>
      <View style={s.page}>
        <Animated.View
          style={[
            s.dim,
            {
              opacity: y.interpolate({
                inputRange: [0, 500],
                outputRange: [1, 0],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <Pressable
            accessibilityLabel="Fermer"
            style={{ flex: 1 }}
            onPress={dismiss}
          />
        </Animated.View>
        <Animated.View style={[s.sheet, { transform: [{ translateY: y }] }]}>
          <View {...drag.panHandlers} style={s.grab}>
            <View style={s.grabber} />
            <View style={s.head}>
              <View style={{ width: 44 }} />
              <Text
                accessibilityRole="header"
                variant="title"
                style={{ flex: 1, textAlign: 'center' }}
              >
                {title}
              </Text>
              <RoundButton icon="close" label="Fermer" onPress={dismiss} />
            </View>
          </View>
          <ScrollView
            style={{ flexGrow: 0 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={s.content}
          >
            {children}
          </ScrollView>
        </Animated.View>
      </View>
    </Overlay>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, justifyContent: 'flex-end', overflow: 'hidden' },
  dim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    width: '100%',
    maxWidth: 540,
    maxHeight: '88%',
    alignSelf: 'center',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    backgroundColor: c.sheet,
  },
  grab: {
    paddingTop: 6,
    paddingHorizontal: gutter,
    ...({ touchAction: 'none' } as object),
  },
  grabber: {
    alignSelf: 'center',
    width: 36,
    height: 5,
    borderRadius: 3,
    marginBottom: 6,
    backgroundColor: c.faint,
  },
  head: { flexDirection: 'row', alignItems: 'center', paddingBottom: 12 },
  content: {
    gap: 16,
    paddingHorizontal: gutter,
    paddingTop: 4,
    paddingBottom: safeBottom(28),
  },
});
