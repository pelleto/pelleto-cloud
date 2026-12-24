import { View } from 'react-native';
import { Badge, Button, Card, Group, ListRow, Text, Tile } from '../components';
import { colors as c } from '../design/theme';
import type { Job, Visit } from '../lib/dispatch';
import type { Flow } from './App';
import { money } from './Order';
import { History } from './Tracking';

export function Contracts({
  contract,
  live,
  visits,
  open,
  follow,
  record,
}: {
  contract?: Job;
  live?: string;
  visits: Visit[];
  open: (name: Flow, subject?: string) => void;
  follow: () => void;
  record: () => void;
}) {
  return (
    <>
      {live && (
        <Group>
          <ListRow
            left={<Tile icon="plow" color={c.primary} />}
            title={live}
            subtitle="Suivre l’équipe sur la carte"
            onPress={follow}
          />
        </Group>
      )}
      {contract ? (
        <Card style={{ gap: 16 }}>
          <Badge label="Contrat actif" />
          <View>
            <Text variant="h2">{contract.company}</Text>
            <Text color={c.muted}>Forfait {contract.plan}</Text>
          </View>
          <View>
            <Text>{contract.address}</Text>
            <Text color={c.muted}>Jusqu’au 15 avril 2027</Text>
            <Text color={c.muted}>
              {money(contract.price)}, réf. {contract.id}
            </Text>
          </View>
          <Button
            variant="secondary"
            title="Voir l’entreprise"
            onPress={() => open('detail', contract.company)}
          />
        </Card>
      ) : (
        <Card style={{ gap: 16 }}>
          <View style={{ gap: 4 }}>
            <Text variant="h2">Aucun contrat de saison</Text>
            <Text color={c.muted}>
              Une équipe passe à chaque bordée, sans que tu aies à y penser.
            </Text>
          </View>
          <Button
            title="Comparer les contrats"
            onPress={() => open('partners')}
          />
        </Card>
      )}
      <History visits={visits} record={record} />
    </>
  );
}
