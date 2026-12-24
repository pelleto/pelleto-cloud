import { ReactNode, useEffect, useRef } from 'react';
import {
  Animated,
  SafeAreaView,
  StatusBar,
  Platform,
  View,
  Text as NativeText,
  TextProps,
  TextInput,
  TextInputProps,
  Pressable,
  StyleProp,
  Switch,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import { Icon } from './Art';
import {
  colors as c,
  glass,
  radius,
  spacing as s,
  typography as t,
} from '../design/theme';

// On the web, pages run under the notch and use safeTop() and safeBottom() themselves.
const Frame = Platform.OS === 'web' ? View : SafeAreaView;
export function Screen({ children }: { children: ReactNode }) {
  return (
    <Frame
      style={{
        flex: 1,
        backgroundColor: c.bg,
        ...(Platform.OS === 'android' && {
          paddingTop: StatusBar.currentHeight,
        }),
      }}
    >
      <StatusBar barStyle="default" />
      <View style={styles.column}>{children}</View>
    </Frame>
  );
}
export function Text({
  variant = 'body',
  color = c.text,
  style,
  ...props
}: TextProps & { variant?: keyof typeof t; color?: string }) {
  return <NativeText {...props} style={[t[variant], { color }, style]} />;
}

const fills = {
  primary: { backgroundColor: c.primary },
  secondary: { backgroundColor: c.fill },
  // White, for photos.
  light: { backgroundColor: c.white },
  // On photos, the same in both themes.
  glass: {
    ...glass,
    backgroundColor: 'rgba(40,40,60,0.5)',
    borderColor: 'rgba(255,255,255,0.16)',
  },
  ghost: { minHeight: 44 },
  danger: { backgroundColor: c.fill },
};
export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  variant?: keyof typeof fills;
  disabled?: boolean;
}) {
  const color =
    variant === 'light'
      ? c.black
      : variant === 'danger'
        ? c.danger
        : variant === 'secondary' || variant === 'ghost'
          ? c.accent
          : c.white;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        fills[variant],
        { opacity: disabled ? 0.4 : pressed ? 0.7 : 1 },
      ]}
    >
      <Text
        variant={variant === 'ghost' ? 'body' : 'title'}
        style={{ textAlign: 'center' }}
        color={color}
      >
        {title}
      </Text>
    </Pressable>
  );
}
// Round floating button, as in iOS toolbars.
export function RoundButton({
  icon,
  label,
  onPress,
  children,
}: {
  icon: Parameters<typeof Icon>[0]['name'];
  label: string;
  onPress: () => void;
  children?: ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        glass,
        styles.round,
        pressed && { opacity: 0.6 },
      ]}
    >
      <Icon name={icon} color={c.text} size={22} weight={2.1} />
      {children}
    </Pressable>
  );
}
export function Card({
  style,
  onPress,
  children,
}: {
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  children: ReactNode;
}) {
  return onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        style,
        pressed && { backgroundColor: c.pressed },
      ]}
    >
      {children}
    </Pressable>
  ) : (
    <View style={[styles.card, style]}>{children}</View>
  );
}
export function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text variant="caption" color={c.accent} style={{ fontWeight: '600' }}>
        {label}
      </Text>
    </View>
  );
}
export function Avatar({
  name,
  size = 44,
  tinted = false,
}: {
  name: string;
  size?: number;
  tinted?: boolean;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: tinted ? c.primary : c.raised,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        color={tinted ? c.white : c.text}
        style={{ fontWeight: '600', fontSize: size * 0.38 }}
      >
        {name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((word) => word[0])
          .join('')
          .toUpperCase()}
      </Text>
    </View>
  );
}
// Coloured square icon, as in the iOS Settings app.
export function Tile({
  icon,
  color,
}: {
  icon: Parameters<typeof Icon>[0]['name'];
  color: string;
}) {
  return (
    <View style={[styles.tile, { backgroundColor: color }]}>
      <Icon name={icon} color={c.white} size={19} weight={2} />
    </View>
  );
}
export function Chevron() {
  return <Icon name="chevron" size={15} weight={3} color={c.faint} />;
}
export function ListRow({
  title,
  subtitle,
  onPress,
  right,
  left,
  link = false,
  danger = false,
  checked,
}: {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
  left?: ReactNode;
  link?: boolean;
  danger?: boolean;
  // Set on single-choice lists: the chosen row shows a checkmark.
  checked?: boolean;
}) {
  const content = (
    <>
      {left}
      <View style={styles.rowBody}>
        <View style={{ flex: 1, gap: 1 }}>
          <Text color={danger ? c.danger : link ? c.accent : c.text}>
            {title}
          </Text>
          {subtitle && (
            <Text color={c.muted} style={{ fontSize: 15, lineHeight: 20 }}>
              {subtitle}
            </Text>
          )}
        </View>
        {right}
        {checked !== undefined ? (
          <View style={{ width: 22 }}>
            {checked && <Icon name="check" size={22} weight={2.6} />}
          </View>
        ) : (
          onPress && !link && !danger && <Chevron />
        )}
      </View>
    </>
  );
  return onPress ? (
    <Pressable
      accessibilityRole={checked === undefined ? 'button' : 'radio'}
      accessibilityState={checked === undefined ? undefined : { checked }}
      style={({ pressed }) => [
        styles.row,
        pressed && { backgroundColor: c.pressed },
      ]}
      onPress={onPress}
    >
      {content}
    </Pressable>
  ) : (
    <View style={styles.row}>{content}</View>
  );
}
// Form row, meant to sit in a Group: label on the left, value on the right.
export function TextField({
  label,
  style,
  ...props
}: TextInputProps & { label: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.rowBody, props.multiline && styles.tall]}>
        <Text style={{ width: 104 }}>{label}</Text>
        <TextInput
          accessibilityLabel={label}
          placeholderTextColor={c.faint}
          selectionColor={c.accent}
          {...props}
          style={[t.body, styles.input, style]}
        />
      </View>
    </View>
  );
}
export function SectionHeader({ title }: { title: string }) {
  return (
    <Text
      accessibilityRole="header"
      variant="title"
      color={c.muted}
      style={styles.section}
    >
      {title}
    </Text>
  );
}
// Inset grouped list. The last row's divider is clipped off.
export function Group({
  title,
  footer,
  children,
}: {
  title?: string;
  footer?: string;
  children: ReactNode;
}) {
  return (
    <View>
      {title && <SectionHeader title={title} />}
      <View style={styles.group}>
        <View style={{ marginBottom: -1 }}>{children}</View>
      </View>
      {footer && (
        <Text variant="caption" color={c.muted} style={styles.footer}>
          {footer}
        </Text>
      )}
    </View>
  );
}

export function Toggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const slide = useRef(new Animated.Value(value ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(slide, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value, slide]);
  // The phone build has the real switch. The web needs a drawn one.
  if (Platform.OS !== 'web')
    return (
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: c.success, false: c.pressed }}
      />
    );
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      aria-checked={value}
      hitSlop={10}
      onPress={() => onChange(!value)}
    >
      <View style={styles.track}>
        <Animated.View style={[styles.on, { opacity: slide }]} />
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [
                {
                  translateX: slide.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 21],
                  }),
                },
              ],
            },
          ]}
        />
      </View>
    </Pressable>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  style,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.segments, style]}>
      {options.map((option) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityState={{ selected: option === value }}
          onPress={() => onChange(option)}
          style={[
            styles.segment,
            option === value && { backgroundColor: c.thumb },
          ]}
        >
          <Text
            variant="caption"
            numberOfLines={1}
            style={{
              fontSize: 14,
              fontWeight: option === value ? '600' : '500',
            }}
          >
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  column: {
    flex: 1,
    width: '100%',
    maxWidth: 540,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  group: {
    overflow: 'hidden',
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  card: {
    padding: s.lg,
    borderRadius: radius.card,
    gap: s.md,
    backgroundColor: c.surface,
  },
  button: {
    minHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s.xl,
    paddingVertical: s.md,
    borderRadius: 25,
  },
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: c.tint,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },
  tile: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { paddingHorizontal: s.lg, paddingBottom: s.sm },
  footer: { paddingHorizontal: s.lg, paddingTop: s.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingLeft: s.lg,
  },
  // The divider starts at the text, not under the icon.
  rowBody: {
    flex: 1,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 53,
    marginRight: s.lg,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: c.line,
  },
  tall: { alignItems: 'flex-start', minHeight: 100 },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    color: c.text,
    ...(Platform.OS === 'web' &&
      ({ outlineStyle: 'none' } as unknown as ViewStyle)),
  },
  track: {
    width: 62,
    height: 28,
    borderRadius: 14,
    padding: 2,
    overflow: 'hidden',
    backgroundColor: c.pressed,
  },
  on: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: c.success,
  },
  thumb: { width: 37, height: 24, borderRadius: 12, backgroundColor: c.white },
  segments: {
    flexDirection: 'row',
    height: 38,
    padding: 3,
    borderRadius: 19,
    backgroundColor: c.fill,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 16,
  },
});
