import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import welcome from '../assets/welcome.jpg';
import { Button, Group, Text, TextField } from '../components';
import { Icon } from '../components/Art';
import { colors as c, safeBottom } from '../design/theme';

export function Welcome({
  start,
  signIn,
}: {
  start: () => void;
  signIn: () => void;
}) {
  return (
    <View style={s.page}>
      <Image source={welcome} style={s.photo} resizeMode="cover" />
      <View style={{ alignItems: 'center', gap: 14 }}>
        <View style={s.logo}>
          <Icon name="flake" color={c.white} size={62} />
          <Text accessibilityRole="header" style={s.wordmark}>
            Pelleto
          </Text>
        </View>
        <Text style={s.tagline}>
          Le déneigement, à la{' '}
          <Text style={[s.tagline, { fontWeight: '700' }]}>demande.</Text>
        </Text>
      </View>
      <View style={{ gap: 12 }}>
        <Button variant="light" title="Commencer" onPress={start} />
        <Button variant="glass" title="Se connecter" onPress={signIn} />
      </View>
    </View>
  );
}

export function SignIn({
  email,
  enter,
}: {
  email: string;
  enter: (email: string) => void;
}) {
  const [value, setValue] = useState(email);
  return (
    <>
      <View style={{ gap: 4 }}>
        <Text variant="h1">Content de te revoir</Text>
        <Text color={c.muted}>Entre le courriel de ton compte Pelleto.</Text>
      </View>
      <Group footer="Démo : aucun code n’est envoyé et rien n’est vérifié.">
        <TextField
          label="Courriel"
          autoComplete="email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={value}
          onChangeText={setValue}
        />
      </Group>
      <Button
        title="Continuer"
        disabled={!/^\S+@\S+\.\S+$/.test(value.trim())}
        onPress={() => enter(value.trim())}
      />
    </>
  );
}

const s = StyleSheet.create({
  photo: {
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  page: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: '34%',
    paddingBottom: safeBottom(34),
  },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  wordmark: {
    color: c.white,
    fontSize: 58,
    lineHeight: 66,
    fontWeight: '800',
    fontStyle: 'italic',
    letterSpacing: -2,
  },
  tagline: { color: c.white, fontSize: 20, lineHeight: 26 },
});
