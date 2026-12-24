import {
  ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  PanResponder,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { colors as c, gutter, safeTop } from '../design/theme';
import { RoundButton, Text } from './index';

// iOS page stack: pages slide in from the right, stay alive underneath, and
// a swipe from the left edge goes back.
export function Navigator<T extends { id: string }>({
  stack,
  root,
  render,
  back,
}: {
  stack: T[];
  root: ReactNode;
  render: (page: T) => ReactNode;
  back: () => void;
}) {
  const [layers, setLayers] = useState(stack);
  const [moving, setMoving] = useState<string>();
  const [width, setWidth] = useState(393);
  // Position of the moving page: 0 in place, 1 off screen.
  const slide = useRef(new Animated.Value(0)).current;
  const latest = useRef(stack);
  const still = useRef(false);
  const go = useRef({ back, width });
  go.current = { back, width };

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      still.current = reduced;
    });
  }, []);

  function animate(toValue: number, done: () => void) {
    Animated.timing(slide, {
      toValue,
      duration: still.current ? 0 : 380,
      easing: Easing.bezier(0.32, 0.72, 0, 1),
      useNativeDriver: false,
    }).start(({ finished }) => finished && done());
  }

  useLayoutEffect(() => {
    const before = latest.current;
    latest.current = stack;
    const top = stack[stack.length - 1];
    const old = before[before.length - 1];
    if (top?.id === old?.id) {
      setLayers(stack);
      return;
    }
    const pushing = !!top && !before.some((page) => page.id === top.id);
    if (pushing) slide.setValue(1);
    setLayers(pushing ? [...before, top] : [...stack, old]);
    setMoving(pushing ? top.id : old.id);
    animate(pushing ? 0 : 1, () => {
      setLayers(latest.current);
      setMoving(undefined);
    });
  }, [stack.map((page) => page.id).join()]);

  const swipe = useMemo(() => {
    const cancel = () => animate(0, () => setMoving(undefined));
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        slide.setValue(0);
        setMoving(latest.current[latest.current.length - 1]?.id);
      },
      onPanResponderMove: (_, { dx }) =>
        slide.setValue(Math.min(1, Math.max(0, dx / go.current.width))),
      onPanResponderRelease: (_, { dx, vx }) => {
        if (dx > go.current.width * 0.35 || vx > 0.4) go.current.back();
        else cancel();
      },
      onPanResponderTerminate: cancel,
    });
  }, []);

  const last = layers.length;
  return (
    <View
      style={{ flex: 1 }}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
    >
      {[undefined, ...layers].map((page, i) => {
        const top = i === last;
        const under = !!moving && i === last - 1;
        const covered = !top && !under;
        return (
          <Animated.View
            key={page?.id ?? 'root'}
            pointerEvents={top ? 'auto' : 'none'}
            accessibilityElementsHidden={!top}
            importantForAccessibility={top ? 'auto' : 'no-hide-descendants'}
            style={[
              s.layer,
              covered && s.covered,
              moving &&
                (top || under) && {
                  transform: [
                    {
                      translateX: slide.interpolate({
                        inputRange: [0, 1],
                        outputRange: top ? [0, width] : [-width * 0.3, 0],
                      }),
                    },
                  ],
                },
            ]}
          >
            {page ? render(page) : root}
            {under && (
              <Animated.View
                pointerEvents="none"
                style={[
                  s.layer,
                  {
                    backgroundColor: c.black,
                    opacity: slide.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.25, 0],
                    }),
                  },
                ]}
              />
            )}
          </Animated.View>
        );
      })}
      {stack.length > 0 && <View {...swipe.panHandlers} style={s.edge} />}
    </View>
  );
}

// Buttons float over the page. The title fades in once the page scrolls under it.
export function NavBar({
  title,
  back,
  scrolled,
  titled = true,
}: {
  title: string;
  back?: () => void;
  scrolled: boolean;
  titled?: boolean;
}) {
  return (
    <View pointerEvents="box-none" style={s.bar}>
      <View
        pointerEvents="none"
        style={[s.veil, fade, { opacity: scrolled ? 1 : 0 }]}
      />
      <View style={s.side}>
        {back && <RoundButton icon="back" label="Retour" onPress={back} />}
      </View>
      <Text
        accessibilityRole="header"
        aria-hidden={!titled}
        variant="title"
        numberOfLines={1}
        style={[s.title, fade, { opacity: titled ? 1 : 0 }]}
      >
        {title}
      </Text>
      <View style={s.side} />
    </View>
  );
}

// Scrolling page. `large` shows an iOS large title that shrinks into the bar.
export function Page({
  title,
  large = false,
  heading = large,
  back,
  bottom = 40,
  children,
}: {
  title: string;
  large?: boolean;
  // False when the page draws its own large heading.
  heading?: boolean;
  back?: () => void;
  bottom?: number;
  children: ReactNode;
}) {
  const [offset, setOffset] = useState(0);
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={({ nativeEvent }) => {
          const y = nativeEvent.contentOffset.y;
          setOffset(y > 44 ? 2 : y > 4 ? 1 : 0);
        }}
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: gutter,
          paddingTop: safeTop(back ? 66 : 12),
          paddingBottom: bottom,
          gap: 20,
        }}
      >
        {heading && (
          <Text accessibilityRole="header" variant="display">
            {title}
          </Text>
        )}
        {children}
      </ScrollView>
      <NavBar
        title={title}
        back={back}
        scrolled={offset > 0}
        titled={!large || offset === 2}
      />
    </View>
  );
}

const fade = {
  transitionProperty: 'opacity',
  transitionDuration: '200ms',
} as unknown as ViewStyle;
const softEdge =
  Platform.OS === 'web'
    ? ({
        backgroundImage: `linear-gradient(${c.veil} 45%, ${c.clear})`,
      } as unknown as ViewStyle)
    : { backgroundColor: c.bg };

const s = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: c.bg,
  },
  covered:
    Platform.OS === 'web'
      ? ({ visibility: 'hidden' } as unknown as ViewStyle)
      : { opacity: 0 },
  edge: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 14,
    ...(Platform.OS === 'web' &&
      ({ touchAction: 'none' } as unknown as ViewStyle)),
  },
  bar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: safeTop(6),
    paddingHorizontal: gutter,
    paddingBottom: 6,
  },
  veil: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: -18,
    ...softEdge,
  },
  side: { width: 44, height: 44 },
  title: { flex: 1, textAlign: 'center', paddingHorizontal: 8 },
});
