import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Badge, Button, Card, ListRow, Text } from '../components';
import { colors } from '../design/theme';

export type OrderStep = 'estimate' | 'partners' | 'detail' | 'contract' | 'pay';

type OrderProps = {
  step: OrderStep;
  address: string;
  sector: string;
  credits: number;
  company: string;
  next: (step: OrderStep, company?: string) => void;
  confirm: (totalAfterCredit: number, applied: number) => void;
  edit: () => void;
};

const companies = [
  {
    name: 'Déneigement Boréal',
    rating: '4,9',
    reviews: 128,
    price: 449,
    about:
      'Depuis 2012, Marc et son équipe sillonnent les rues de Montréal avec des tracteurs compacts adaptés aux entrées étroites.',
    extra: 'Dégagement du banc de neige après le passage de la ville',
    mark: 'M16 2 5 17h6L3 26h11v4h4v-4h11l-8-9h6Z',
    tint: '#107668',
  },
  {
    name: 'Équipe Nordik',
    rating: '4,8',
    reviews: 96,
    price: 495,
    about:
      'Une entreprise familiale spécialisée dans les entrées résidentielles et les petits immeubles du quartier.',
    extra: 'Pelletage du trottoir privé jusqu’à la porte',
    mark: 'M1 26 13 5l5 9 4-6 10 18h-6l-4-8-5 8Zm9-5h6l-3-6Z',
    tint: colors.cobalt,
  },
  {
    name: 'Neige Express',
    rating: '4,7',
    reviews: 83,
    price: 525,
    about:
      'Ses équipes de nuit préparent les entrées avant le départ au travail et repassent après les fortes chutes.',
    extra: 'Épandage d’abrasif sur les plaques de glace',
    mark: 'M9 4h22l-4 6H5Zm-4 9h22l-4 6H1Zm3 9h12l-4 6H4Z',
    tint: colors.nuit,
  },
];

type Company = (typeof companies)[number];

function CompanyHeader({ partner }: { partner: Company }) {
  return (
    <View style={styles.row}>
      <View style={[styles.logo, { backgroundColor: partner.tint }]}>
        <Svg width={27} height={27} viewBox="0 0 32 32">
          <Path d={partner.mark} fill={colors.white} fillRule="evenodd" />
        </Svg>
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <Text variant="title">{partner.name}</Text>
        <View style={styles.row}>
          <Svg width={16} height={16} viewBox="0 0 20 20">
            <Path
              fill={colors.window}
              d="M10 0l3 6.5 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1Z"
            />
          </Svg>
          <Text variant="label">{partner.rating} / 5</Text>
          <Text variant="caption" color={colors.muted}>
            {partner.reviews} avis
          </Text>
        </View>
      </View>
    </View>
  );
}

function Services({ partner }: { partner: Company }) {
  return (
    <Card style={styles.stack}>
      <Text variant="title">Forfait saisonnier · {partner.price} $</Text>
      <Text variant="caption" color={colors.muted}>
        De la signature au 15 avril 2027 · Taxes incluses
      </Text>
      {[
        'Entrée de deux voitures maximum',
        'Passages illimités dès 5 cm de neige',
        partner.extra,
        'Suivi et photo après chaque passage',
      ].map((item) => (
        <View key={item} style={styles.row}>
          <Text color={colors.cobalt}>✓</Text>
          <Text style={{ flex: 1 }}>{item}</Text>
        </View>
      ))}
    </Card>
  );
}

function Amount({
  label,
  value,
  total = false,
}: {
  label: string;
  value: number;
  total?: boolean;
}) {
  return (
    <View style={[styles.row, total && styles.divider]}>
      <Text style={{ flex: 1 }} variant={total ? 'title' : 'body'}>
        {label}
      </Text>
      <Text
        variant={total ? 'h2' : 'label'}
        color={value < 0 ? colors.cobalt : colors.ink}
      >
        {value < 0 ? '−' : ''}
        {Math.abs(value)} $
      </Text>
    </View>
  );
}

export function Order({
  step,
  address,
  sector,
  credits,
  company,
  next,
  confirm,
  edit,
}: OrderProps) {
  const [accepted, setAccepted] = useState(false);
  const partner = companies.find((item) => item.name === company);
  const location = (
    <Card>
      <ListRow
        title={address}
        subtitle={sector}
        onPress={edit}
        right={
          <Text variant="label" color={colors.cobalt}>
            Modifier
          </Text>
        }
      />
    </Card>
  );

  if (step === 'partners') {
    return (
      <>
        <Text variant="h1">Entreprises partenaires</Text>
        <Text color={colors.muted}>
          Ces équipes desservent ton secteur. Les prix varient selon la taille
          de l’entrée.
        </Text>
        {companies.map((item) => (
          <Card
            key={item.name}
            style={styles.stack}
            onPress={() => next('detail', item.name)}
          >
            <CompanyHeader partner={item} />
            <Text variant="caption" color={colors.muted}>
              Secteur · {sector}
            </Text>
            <View style={[styles.row, styles.divider]}>
              <Text variant="label" style={{ flex: 1 }}>
                {item.price} à {item.price + 120} $ / saison
              </Text>
              <Text variant="label" color={colors.cobalt}>
                Voir →
              </Text>
            </View>
          </Card>
        ))}
      </>
    );
  }

  if (partner && step === 'detail') {
    return (
      <>
        <Text variant="h1">Ton partenaire</Text>
        <Card style={styles.stack}>
          <CompanyHeader partner={partner} />
          <Badge label={sector} />
          <Text>{partner.about}</Text>
        </Card>
        <Services partner={partner} />
        <Button
          title="Consulter le contrat"
          onPress={() => next('contract', company)}
        />
      </>
    );
  }

  if (partner && step === 'contract') {
    return (
      <>
        <Text variant="h1">Contrat saisonnier</Text>
        <CompanyHeader partner={partner} />
        {location}
        <Services partner={partner} />
        <Text color={colors.muted}>
          Paiement unique, sans renouvellement automatique. La signature et le
          paiement sont simulés.
        </Text>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: accepted }}
          onPress={() => setAccepted(!accepted)}
          style={styles.row}
        >
          <View
            style={[
              styles.check,
              accepted && { backgroundColor: colors.cobalt },
            ]}
          >
            {accepted && <Text color={colors.white}>✓</Text>}
          </View>
          <Text style={{ flex: 1 }}>
            J’accepte les conditions du contrat avec {company} et je signe
            électroniquement.
          </Text>
        </Pressable>
        <Button
          title="Continuer au paiement"
          disabled={!accepted}
          onPress={() => next('pay', company)}
        />
      </>
    );
  }

  if (step === 'estimate') {
    return (
      <>
        <Text variant="h1">Déneiger maintenant</Text>
        {location}
        <Card style={styles.stack}>
          <Badge label="Un passage · Sans contrat" />
          <Text variant="display">49 $</Text>
          <Text variant="caption" color={colors.muted}>
            Prix estimé, taxes incluses
          </Text>
          <Text style={styles.divider}>
            Déneigement d’une entrée de deux voitures maximum, avec suivi en
            direct et photo du résultat.
          </Text>
        </Card>
        <Text color={colors.muted}>
          Après le paiement, Pelleto envoie une équipe disponible dans ton
          secteur.
        </Text>
        <Button title="Continuer au paiement" onPress={() => next('pay', '')} />
      </>
    );
  }

  const price = partner?.price ?? 49;
  const applied = Math.min(credits, price);
  const total = price - applied;
  return (
    <>
      <Text variant="h1">Paiement</Text>
      <Card style={styles.stack}>
        <Text variant="title">{partner?.name ?? 'Déneigement ponctuel'}</Text>
        <Text color={colors.muted}>{address}</Text>
        <Amount
          label={partner ? 'Forfait saisonnier' : 'Un passage'}
          value={price}
        />
        <Amount label="Crédit appliqué" value={-applied} />
        <Amount label="Total à payer" value={total} total />
        <Text variant="caption" color={colors.muted}>
          Taxes incluses · Dollars canadiens
        </Text>
      </Card>
      <Card>
        <ListRow
          title="Visa •••• 4242"
          subtitle="Paiement simulé · Aucun débit réel"
        />
      </Card>
      <Button
        title={partner ? `M’abonner pour ${total} $` : `Payer ${total} $`}
        onPress={() => confirm(total, applied)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stack: { gap: 14 },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 14 },
  check: {
    width: 25,
    height: 25,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: colors.cobalt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
