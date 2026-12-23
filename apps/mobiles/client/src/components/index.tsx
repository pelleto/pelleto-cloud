import { ReactNode } from 'react';
import {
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
  ViewStyle,
  StyleSheet,
} from 'react-native';
import {
  colors as c,
  radius,
  spacing as s,
  typography as t,
} from '../design/theme';
export function Screen({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: c.snow,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      }}
    >
      <StatusBar barStyle="dark-content" backgroundColor={c.snow} />
      <View
        style={{ flex: 1, width: '100%', maxWidth: 540, alignSelf: 'center' }}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}
export function Text({
  variant = 'body',
  color = c.ink,
  style,
  ...props
}: TextProps & { variant?: keyof typeof t; color?: string }) {
  return <NativeText {...props} style={[t[variant], { color }, style]} />;
}
type Action = { title: string; onPress: () => void };
export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: Action & {
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          opacity: disabled ? 0.45 : pressed ? 0.75 : 1,
          backgroundColor: variant === 'primary' ? c.cobalt : 'transparent',
          borderWidth: variant === 'secondary' ? 1.5 : 0,
        },
      ]}
    >
      <Text
        variant="label"
        style={{ textAlign: 'center' }}
        color={variant === 'primary' ? c.white : c.cobalt}
      >
        {title}
      </Text>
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
      style={({ pressed }) => [styles.card, style, pressed && { opacity: 0.8 }]}
    >
      {children}
    </Pressable>
  ) : (
    <View style={[styles.card, style]}>{children}</View>
  );
}
export function Badge({ label }: { label: string }) {
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        backgroundColor: c.frost,
        paddingHorizontal: 11,
        paddingVertical: 5,
        borderRadius: radius.pill,
      }}
    >
      <Text variant="caption" color={c.cobalt}>
        {label}
      </Text>
    </View>
  );
}
export function Avatar({ name }: { name: string }) {
  return (
    <View
      style={{
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: c.frost,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text variant="label" color={c.cobalt}>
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
export function ListRow({
  title,
  subtitle,
  onPress,
  right,
}: {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  right?: ReactNode;
}) {
  const content = (
    <>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="label">{title}</Text>
        {subtitle && (
          <Text variant="caption" color={c.muted}>
            {subtitle}
          </Text>
        )}
      </View>
      {right ??
        (onPress && (
          <Text variant="h2" color={c.cobalt}>
            ›
          </Text>
        ))}
    </>
  );
  return onPress ? (
    <Pressable accessibilityRole="button" style={styles.row} onPress={onPress}>
      {content}
    </Pressable>
  ) : (
    <View style={styles.row}>{content}</View>
  );
}
export function TextField({
  label,
  style,
  ...props
}: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: s.sm }}>
      <Text variant="label">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.muted}
        {...props}
        style={[
          t.body,
          {
            color: c.ink,
            borderWidth: 1,
            borderColor: '#CBD4EC',
            borderRadius: radius.small,
            padding: 14,
            minHeight: 52,
            backgroundColor: c.white,
          },
          style,
        ]}
      />
    </View>
  );
}
export function SectionHeader({ title }: { title: string }) {
  return (
    <Text accessibilityRole="header" variant="title">
      {title}
    </Text>
  );
}
const styles = StyleSheet.create({
  card: {
    padding: s.xl,
    borderRadius: radius.card,
    gap: s.md,
    backgroundColor: c.white,
    shadowColor: c.nuit,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.065,
    shadowRadius: 12,
    elevation: 2,
  },
  button: {
    minHeight: 52,
    borderRadius: radius.pill,
    borderColor: c.cobalt,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s.lg,
    paddingVertical: s.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s.md,
    minHeight: 48,
    paddingVertical: s.xs,
  },
});
