import { Image, StyleSheet, View } from 'react-native';
import banner from '../assets/banner.webp';
import { Badge, Button, Group, ListRow, Text, Tile } from '../components';
import { colors as c, radius } from '../design/theme';
import type { Flow } from './App';
import { companies, CompanyMark, money } from './Order';

export function Offers({
  sector,
  open,
}: {
  sector: string;
  open: (name: Flow, subject?: string) => void;
}) {
  const nearby = companies.filter((company) => company.zones.includes(sector));
  const promotions = nearby.filter((company) => company.promo);
  return (
    <>
      <View style={s.card}>
        <Image source={banner} style={s.image} resizeMode="cover" />
        <View style={{ padding: 16, gap: 14 }}>
          <View>
            <Text variant="h2">Ton hiver réglé d’avance</Text>
            <Text color={c.muted}>
              Contrats de saison dès{' '}
              {money(Math.min(...nearby.map((item) => item.plans[0].price)))},
              payables en 4 versements.
            </Text>
          </View>
          <Button
            title="Comparer les contrats"
            onPress={() => open('partners')}
          />
        </View>
      </View>

      <Group title="Chez nos partenaires">
        {promotions.map((company) => (
          <ListRow
            key={company.name}
            left={<CompanyMark partner={company} />}
            title={company.promo ?? ''}
            subtitle={`${company.name}, dès ${money(company.plans[0].price)}`}
            onPress={() => open('detail', company.name)}
          />
        ))}
      </Group>

      <Group title="Avec Pelleto">
        <ListRow
          left={<Tile icon="card" color={c.primary} />}
          title="Lie tes cartes avantages"
          subtitle="Scène+, CAA-Québec, exemples pour l’instant"
          onPress={() => open('memberships')}
        />
        <ListRow
          left={<Tile icon="people" color="#34A853" />}
          title="Parraine un voisin"
          subtitle="10 $ pour toi, 10 % de rabais pour lui"
          onPress={() => open('invite')}
        />
        <ListRow
          left={<Tile icon="gift" color="#E5484D" />}
          title="Offre un déneigement"
          subtitle="Un passage ou tout l’hiver"
          onPress={() => open('gift')}
        />
      </Group>

      <Group title="Sel et équipement">
        {['Sel et abrasif livrés', 'Pelles et grattoirs'].map((title) => (
          <ListRow
            key={title}
            title={title}
            right={<Badge label="Bientôt" />}
          />
        ))}
      </Group>
    </>
  );
}

const s = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  // The picture fades into this blue on its left side.
  image: { width: '100%', height: 150, backgroundColor: '#232943' },
});
