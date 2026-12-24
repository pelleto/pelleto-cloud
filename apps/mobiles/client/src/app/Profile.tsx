import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import {
  Avatar,
  Button,
  Card,
  Chevron,
  Group,
  ListRow,
  Text,
  TextField,
  Tile,
  Toggle,
} from '../components';
import { Icon } from '../components/Art';
import { Sheet } from '../components/Sheet';
import { useScheme, type Theme } from '../design/appearance';
import { colors as c, palettes } from '../design/theme';
import type { Account } from '../lib/dispatch';
import { methodNames, usable } from '../lib/payment';
import type { Flow } from './App';
import { money } from './Order';

export function Profile({
  account,
  passages,
  open,
  history,
  patch,
  signOut,
  reset,
}: {
  account: Account;
  passages: number;
  open: (name: Flow, company?: string) => void;
  history: () => void;
  patch: (changes: Partial<Account>) => void;
  signOut: () => void;
  reset: () => void;
}) {
  const { alerts, contract, selected } = account;
  const method = usable(account.method);
  const [resetting, setResetting] = useState(false);
  return (
    <>
      <Card onPress={() => open('personal')} style={s.header}>
        <Avatar name={account.name} size={60} tinted />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 20, lineHeight: 26, fontWeight: '600' }}>
            {account.name}
          </Text>
          <Text variant="caption" color={c.muted}>
            {account.email}
          </Text>
          <Text variant="caption" color={c.muted}>
            {account.phone}
          </Text>
        </View>
        <Chevron />
      </Card>

      <View style={s.figures}>
        {[
          ['Passages', String(passages)],
          ['Crédits', money(account.credits)],
        ].map(([label, value]) => (
          <Card key={label} style={s.figure}>
            <Text variant="caption" color={c.muted}>
              {label}
            </Text>
            <Text variant="h2">{value}</Text>
          </Card>
        ))}
      </View>

      <Group title="Contrat">
        {contract ? (
          <ListRow
            title={contract.company}
            subtitle={`Forfait ${contract.plan}, jusqu’au 15 avril 2027\n${contract.address}\nContrat ${contract.id}`}
            onPress={() => open('detail', contract.company)}
          />
        ) : (
          <>
            <ListRow
              link
              title="Choisir un contrat de saison"
              onPress={() => open('partners')}
            />
            {selected && (
              <ListRow
                title={selected}
                subtitle="Dernière entreprise consultée"
                onPress={() => open('detail', selected)}
              />
            )}
          </>
        )}
      </Group>

      <Group title="Compte">
        <ListRow
          left={<Tile icon="pin" color="#0A84FF" />}
          title="Adresse"
          subtitle={
            account.address + ', ' + (account.place?.city ?? 'Montréal')
          }
          onPress={() => open('address')}
        />
        <ListRow
          left={<Tile icon="card" color="#34A853" />}
          title="Paiement"
          right={<Text color={c.muted}>{methodNames[method]}</Text>}
          onPress={() => open('payment')}
        />
        <ListRow
          left={<Tile icon="Offres" color={c.primary} />}
          title="Cartes avantages"
          subtitle="Scène+, CAA-Québec"
          onPress={() => open('memberships')}
        />
        <ListRow
          left={<Tile icon="Contrats" color="#F08C00" />}
          title="Passages et reçus"
          onPress={history}
        />
      </Group>

      <Group title="Réglages">
        <ListRow
          left={<Tile icon="half" color={c.primary} />}
          title="Apparence"
          right={<Text color={c.muted}>{themeNames[account.theme]}</Text>}
          onPress={() => open('appearance')}
        />
        {['Arrivée de l’équipe', 'Fin du déneigement'].map((label, i) => (
          <ListRow
            key={label}
            left={<Tile icon="bell" color="#E5484D" />}
            title={label}
            right={
              <Toggle
                label={label}
                value={alerts[i]}
                onChange={(value) =>
                  patch({
                    alerts: alerts.map((v, index) => (i === index ? value : v)),
                  })
                }
              />
            }
          />
        ))}
      </Group>

      <Group title="Avantages">
        <ListRow
          left={<Tile icon="people" color="#34A853" />}
          title="Parrainer un voisin"
          subtitle="10 $ de crédit après son premier paiement"
          onPress={() => open('invite')}
        />
        <ListRow
          left={<Tile icon="gift" color="#E5484D" />}
          title="Offrir un déneigement"
          onPress={() => open('gift')}
        />
      </Group>

      <Group>
        <ListRow danger title="Se déconnecter" onPress={signOut} />
        <ListRow
          danger
          title="Réinitialiser la démo"
          onPress={() => setResetting(true)}
        />
      </Group>
      {resetting && (
        <Sheet title="Réinitialiser?" close={() => setResetting(false)}>
          <Text color={c.muted} style={{ textAlign: 'center' }}>
            Ton adresse, tes contrats et tes passages seront effacés. Les
            exemples et le crédit de départ seront rétablis.
          </Text>
          <Button variant="danger" title="Réinitialiser" onPress={reset} />
        </Sheet>
      )}
    </>
  );
}

const themeNames: Record<Theme, string> = {
  system: 'Automatique',
  light: 'Clair',
  dark: 'Sombre',
};

// Miniature of the home page in one theme.
function Preview({ theme }: { theme: 'light' | 'dark' }) {
  const p = palettes[theme];
  return (
    <View style={[s.preview, { backgroundColor: p.bg }]}>
      <View style={[s.bar, { width: 34, backgroundColor: p.text }]} />
      <View style={[s.block, { backgroundColor: p.surface }]} />
      <View style={{ flexDirection: 'row', gap: 5 }}>
        <View style={[s.square, { backgroundColor: c.primary }]} />
        <View style={[s.square, { backgroundColor: p.surface }]} />
        <View style={[s.square, { backgroundColor: p.surface }]} />
      </View>
      <View style={[s.block, { height: 34, backgroundColor: p.surface }]} />
      <View style={[s.dock, { backgroundColor: p.raised }]} />
    </View>
  );
}

export function AppearanceSettings({
  theme,
  save,
}: {
  theme: Theme;
  save: (theme: Theme) => void;
}) {
  const scheme = useScheme();
  return (
    <>
      <Card style={s.themes}>
        {(['light', 'dark'] as const).map((option) => {
          const checked = scheme === option;
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityLabel={themeNames[option]}
              accessibilityState={{ checked }}
              onPress={() => save(option)}
              style={s.theme}
            >
              <Preview theme={option} />
              <Text>{themeNames[option]}</Text>
              <View style={[s.radio, checked && s.checked]}>
                {checked && (
                  <Icon name="check" color={c.white} size={15} weight={3} />
                )}
              </View>
            </Pressable>
          );
        })}
      </Card>
      <Group footer="L’app suit le mode clair ou sombre de ton téléphone.">
        <ListRow
          title="Automatique"
          right={
            <Toggle
              label="Automatique"
              value={theme === 'system'}
              onChange={(automatic) => save(automatic ? 'system' : scheme)}
            />
          }
        />
      </Group>
    </>
  );
}

export function PersonalDetails({
  account,
  save,
}: {
  account: Account;
  save: (changes: Pick<Account, 'name' | 'email' | 'phone'>) => void;
}) {
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [phone, setPhone] = useState(account.phone);
  const valid =
    name.trim() !== '' &&
    /^\S+@\S+\.\S+$/.test(email.trim()) &&
    phone.replace(/\D/g, '').length >= 10;
  return (
    <>
      <Group>
        <TextField
          label="Nom"
          autoComplete="name"
          value={name}
          onChangeText={setName}
          maxLength={60}
        />
        <TextField
          label="Courriel"
          autoComplete="email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
        <TextField
          label="Téléphone"
          autoComplete="tel"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </Group>
      <Button
        title="Enregistrer"
        disabled={!valid}
        onPress={() =>
          save({ name: name.trim(), email: email.trim(), phone: phone.trim() })
        }
      />
    </>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  figures: { flexDirection: 'row', gap: 12 },
  figure: { flex: 1, gap: 2 },
  themes: { flexDirection: 'row', paddingVertical: 22 },
  theme: { flex: 1, alignItems: 'center', gap: 10 },
  preview: {
    width: 92,
    height: 176,
    gap: 6,
    padding: 9,
    paddingTop: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: c.line,
  },
  bar: { height: 7, borderRadius: 4 },
  block: { height: 18, borderRadius: 6 },
  square: { flex: 1, height: 24, borderRadius: 6 },
  dock: {
    position: 'absolute',
    left: 7,
    right: 7,
    bottom: 7,
    height: 14,
    borderRadius: 7,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: c.faint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { borderColor: c.primary, backgroundColor: c.primary },
});
