import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Group, ListRow, Text, TextField } from '../components';
import { Sheet } from '../components/Sheet';
import { colors as c } from '../design/theme';
import { programs, type Cards, type Program } from '../lib/memberships';

const ids = Object.keys(programs) as Program[];

function Mark({ id }: { id: Program }) {
  const { initials, color } = programs[id];
  return (
    <View style={[s.mark, { backgroundColor: color }]}>
      <Text variant="caption" color={c.white} style={{ fontWeight: '700' }}>
        {initials}
      </Text>
    </View>
  );
}

export function Memberships({
  cards,
  save,
}: {
  cards: Cards;
  save: (cards: Cards) => void;
}) {
  const [editing, setEditing] = useState<Program>();
  const [number, setNumber] = useState('');
  const digits = number.replace(/\D/g, '');
  const linked = editing && cards[editing];
  function finish(value?: string) {
    if (editing) save({ ...cards, [editing]: value });
    setEditing(undefined);
  }
  return (
    <>
      <Text color={c.muted} style={{ paddingHorizontal: 16 }}>
        Lie ta carte de membre. Tes avantages s’appliquent tout seuls quand tu
        commandes.
      </Text>
      <Group footer="Démo : aucune entente n’existe encore avec ces programmes. Les avantages sont des exemples et rien n’est vérifié.">
        {ids.map((id) => (
          <ListRow
            key={id}
            left={<Mark id={id} />}
            title={programs[id].name}
            subtitle={
              cards[id] ? 'Carte liée •••• ' + cards[id] : programs[id].perk
            }
            right={cards[id] ? undefined : <Text color={c.accent}>Lier</Text>}
            onPress={() => {
              setNumber('');
              setEditing(id);
            }}
          />
        ))}
      </Group>
      {editing && (
        <Sheet
          title={programs[editing].name}
          close={() => setEditing(undefined)}
        >
          <Text color={c.muted} style={{ textAlign: 'center' }}>
            {programs[editing].perk} (exemple).
          </Text>
          {linked ? (
            <>
              <Group>
                <ListRow
                  title="Carte liée"
                  right={<Text color={c.muted}>•••• {linked}</Text>}
                />
              </Group>
              <Button
                variant="danger"
                title="Délier la carte"
                onPress={() => finish()}
              />
            </>
          ) : (
            <>
              <Group footer="Démo : entre un numéro inventé. Seuls les 4 derniers chiffres sont gardés, sur ton téléphone.">
                <TextField
                  label="Numéro"
                  placeholder="0000 0000 0000 0000"
                  keyboardType="number-pad"
                  autoComplete="off"
                  maxLength={23}
                  value={number}
                  onChangeText={setNumber}
                />
              </Group>
              <Button
                title="Lier la carte"
                disabled={digits.length < 8}
                onPress={() => finish(digits.slice(-4))}
              />
            </>
          )}
        </Sheet>
      )}
    </>
  );
}

const s = StyleSheet.create({
  mark: {
    width: 46,
    height: 32,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
