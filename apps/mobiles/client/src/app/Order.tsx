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
  plan?: string;
  next: (step: OrderStep, company?: string, plan?: string) => void;
  confirm: (totalAfterCredit: number, applied: number, plan?: string) => void;
  edit: () => void;
};

const plateau = 'Le Plateau-Mont-Royal';
const plans = (essential: number, unlimited: number) => [
  { name: 'Essentiel', price: essential },
  { name: 'Illimité', price: unlimited },
];
export type Company = {
  name: string;
  rating: number;
  reviews: string[];
  count: number;
  zones: string[];
  minutes: number;
  available: boolean;
  promo?: string;
  plans: ReturnType<typeof plans>;
  color: string;
  initials: string;
  about: string;
  extra: string;
  mark?: string;
};
export const companies: Company[] = [
  {
    name: 'Déneigement Boréal',
    rating: 4.9,
    count: 128,
    initials: 'DB',
    reviews: [
      '« À 6 h 30, je pouvais déjà sortir ma voiture. » — Léa B.',
      '« Marc est revenu après la charrue, sans rappel. » — Félix R.',
    ],
    zones: [plateau, 'Rosemont', 'Verdun'],
    minutes: 12,
    available: true,
    promo: 'Retour inclus',
    plans: plans(449, 569),
    about:
      'Depuis 2012, Marc et son équipe sillonnent les rues de Montréal avec des tracteurs compacts adaptés aux entrées étroites.',
    extra: 'Dégagement du banc de neige après le passage de la ville',
    mark: 'M16 2 5 17h6L3 26h11v4h4v-4h11l-8-9h6Z',
    color: '#107668',
  },
  {
    name: 'Équipe Nordik',
    rating: 4.8,
    count: 96,
    initials: 'EN',
    reviews: ['« Même le petit chemin jusqu’à ma porte est dégagé. » — Lou G.'],
    zones: [plateau, 'Rosemont'],
    minutes: 24,
    available: true,
    plans: plans(495, 615),
    about:
      'Une entreprise familiale spécialisée dans les entrées résidentielles et les petits immeubles du quartier.',
    extra: 'Pelletage du trottoir privé jusqu’à la porte',
    mark: 'M1 26 13 5l5 9 4-6 10 18h-6l-4-8-5 8Zm9-5h6l-3-6Z',
    color: colors.cobalt,
  },
  {
    name: 'Neige Express',
    rating: 4.7,
    count: 83,
    initials: 'NE',
    reviews: ['« Ils ont mis du gravier sur la pente du garage. » — Max T.'],
    zones: [plateau, 'Verdun'],
    minutes: 38,
    available: false,
    plans: plans(525, 655),
    about:
      'Ses équipes de nuit préparent les entrées avant le départ au travail et repassent après les fortes chutes.',
    extra: 'Épandage d’abrasif sur les plaques de glace',
    mark: 'M9 4h22l-4 6H5Zm-4 9h22l-4 6H1Zm3 9h12l-4 6H4Z',
    color: colors.nuit,
  },
  {
    name: 'Pelle & Pin',
    initials: 'PP',
    color: '#A93813',
    rating: 4.9,
    count: 52,
    reviews: [
      '« Nos plates-bandes ont survécu à la grosse bordée ! » — Kim J.',
    ],
    zones: ['Verdun', 'Rosemont', plateau],
    minutes: 32,
    available: true,
    plans: plans(419, 539),
    promo: 'Tarif de lancement',
    about:
      'Deux voisins paysagistes qui troquent leurs tondeuses pour des souffleuses électriques chaque hiver.',
    extra: 'Pose de balises autour des plates-bandes',
  },
  {
    name: 'Les Pelleteux',
    initials: 'LP',
    color: '#65449F',
    rating: 4.6,
    count: 74,
    reviews: ['« La photo m’a rassurée pendant mes vacances. » — Sarah B.'],
    zones: ['Verdun', 'Rosemont'],
    minutes: 18,
    available: true,
    plans: plans(395, 515),
    about:
      'Une coopérative de quartier qui privilégie le pelletage manuel aux abords des vieux duplex.',
    extra: 'Dégagement de trois marches extérieures',
  },
  {
    name: 'Glacier Montréal',
    initials: 'GM',
    color: '#156083',
    rating: 4.8,
    count: 167,
    reviews: ['« Ils ont pris soin de ma clôture en bois. » — René V.'],
    zones: [plateau, 'Rosemont', 'Verdun'],
    minutes: 45,
    available: false,
    plans: plans(465, 595),
    about:
      'Depuis 2009, nos opérateurs travaillent en tandem dans les ruelles et les cours mitoyennes.',
    extra: 'Dégagement devant les bacs de recyclage',
  },
];

export function CompanyMark({ partner }: { partner: Company }) {
  return (
    <View style={[styles.logo, { backgroundColor: partner.color }]}>
      {partner.mark ? (
        <Svg width={27} height={27} viewBox="0 0 32 32">
          <Path d={partner.mark} fill={colors.white} fillRule="evenodd" />
        </Svg>
      ) : (
        <Text variant="title" color={colors.white}>
          {partner.initials}
        </Text>
      )}
    </View>
  );
}

function CompanyHeader({ partner }: { partner: Company }) {
  return (
    <View style={styles.row}>
      <CompanyMark partner={partner} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text variant="title">{partner.name}</Text>
        <View style={styles.row}>
          <Svg width={16} height={16} viewBox="0 0 20 20">
            <Path
              fill={colors.window}
              d="M10 0l3 6.5 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1Z"
            />
          </Svg>
          <Text variant="label">
            {partner.rating.toFixed(1).replace('.', ',')} / 5
          </Text>
          <Text variant="caption" color={colors.muted}>
            {partner.count} avis
          </Text>
        </View>
      </View>
    </View>
  );
}

function Services({
  partner,
  plan,
}: {
  partner: Company;
  plan: Company['plans'][number];
}) {
  return (
    <Card style={styles.stack}>
      <Text variant="title">
        {plan.name} · {money(plan.price)}
      </Text>
      <Text variant="caption" color={colors.muted}>
        De la signature au 15 avril 2027 · Taxes incluses
      </Text>
      {[
        'Entrée de deux voitures maximum',
        plan.name === 'Illimité'
          ? 'Passages illimités dès 3 cm de neige'
          : 'Jusqu’à 15 passages dès 5 cm de neige',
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
        {money(value)}
      </Text>
    </View>
  );
}

export function money(value: number) {
  return (
    (value < 0 ? '−' : '') +
    Math.abs(value)
      .toFixed(Number.isInteger(value) ? 0 : 2)
      .replace('.', ',') +
    ' $'
  );
}

// Prices are advertised all-in. Reconcile rounding against the service subtotal in cents.
export function Breakdown({
  price,
  credit,
  receipt = false,
}: {
  price: number;
  credit: number;
  receipt?: boolean;
}) {
  const gross = Math.round(price * 100);
  const base = gross / 1.14975;
  const gst = Math.round(base * 0.05);
  const qst = Math.round(base * 0.09975);
  const fee = price >= 300 ? 1295 : 295;
  return (
    <>
      <Amount label="Sous-total" value={(gross - gst - qst - fee) / 100} />
      <Amount label="Frais de service" value={fee / 100} />
      <Amount label="TPS (5 %)" value={gst / 100} />
      <Amount label="TVQ (9,975 %)" value={qst / 100} />
      <Amount label="Crédit appliqué" value={-credit} />
      <Amount
        label={receipt ? 'Total payé' : 'Total à payer'}
        value={price - credit}
        total
      />
      <Text variant="caption" color={colors.muted}>
        Taxes illustratives · Dollars canadiens
      </Text>
    </>
  );
}

export function Order({
  step,
  address,
  sector,
  credits,
  company,
  plan,
  next,
  confirm,
  edit,
}: OrderProps) {
  const [accepted, setAccepted] = useState(false);
  const partner = companies.find((item) => item.name === company);
  const selected =
    partner?.plans.find((item) => item.name === plan) ?? partner?.plans[0];
  const covered = partner?.zones.includes(sector);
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
          {sector} · Prix par saison, frais et taxes inclus.
        </Text>
        {companies
          .filter((item) => item.zones.includes(sector))
          .map((item) => (
            <Card
              key={item.name}
              style={styles.stack}
              onPress={() => next('detail', item.name)}
            >
              <CompanyHeader partner={item} />
              <Text variant="caption" color={colors.muted}>
                Réponse en {item.minutes} min ·{' '}
                {item.available ? 'Disponible maintenant' : 'Sur réservation'}
              </Text>
              <View style={[styles.row, styles.divider]}>
                <Text variant="label" style={{ flex: 1 }}>
                  Dès {money(item.plans[0].price)} / saison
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
          <Badge
            label={`Réponse en ${partner.minutes} min · ${partner.available ? 'Disponible' : 'Sur réservation'}`}
          />
          <Text>{partner.about}</Text>
          <Text variant="label">Secteurs desservis</Text>
          <Text color={colors.muted}>{partner.zones.join(' · ')}</Text>
        </Card>
        <Text variant="h2">Forfaits de saison</Text>
        {!covered && (
          <Button title="Changer d’adresse pour ce secteur" onPress={edit} />
        )}
        {partner.plans.map((item) => (
          <View key={item.name} style={{ gap: 10 }}>
            <Services partner={partner} plan={item} />
            <Button
              disabled={!covered}
              title={`Choisir ${item.name} · ${money(item.price)}`}
              onPress={() => next('contract', company, item.name)}
            />
          </View>
        ))}
        <Card>
          <Text variant="title">Avis du quartier</Text>
          {partner.reviews.map((review) => (
            <Text key={review}>{review}</Text>
          ))}
        </Card>
      </>
    );
  }

  if (partner && selected && step === 'contract') {
    return (
      <>
        <Text variant="h1">Contrat saisonnier</Text>
        <CompanyHeader partner={partner} />
        {location}
        {!covered && (
          <Text accessibilityRole="alert">
            Cette équipe ne dessert pas cette adresse. Modifie l’adresse ou
            choisis une autre équipe.
          </Text>
        )}
        <Services partner={partner} plan={selected} />
        <Text color={colors.muted}>
          Paiement unique, sans renouvellement automatique. La signature et le
          paiement sont simulés.
        </Text>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: accepted }}
          onPress={() => setAccepted(!accepted)}
          style={[styles.row, { minHeight: 44 }]}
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
          disabled={!accepted || !covered}
          onPress={() => next('pay', company, selected.name)}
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

  const price = selected?.price ?? 49;
  const applied = Math.min(credits, price);
  const total = price - applied;
  return (
    <>
      <Text variant="h1">Paiement</Text>
      <Card style={styles.stack}>
        <Text variant="title">{partner?.name ?? 'Déneigement ponctuel'}</Text>
        <Text color={colors.muted}>{address}</Text>
        <Badge label={selected ? 'Saison · ' + selected.name : 'Un passage'} />
        <Breakdown price={price} credit={applied} />
      </Card>
      <Card>
        <ListRow
          title="Visa •••• 4242"
          subtitle="Paiement simulé · Aucun débit réel"
        />
      </Card>
      <Button
        title={
          partner ? `M’abonner pour ${money(total)}` : `Payer ${money(total)}`
        }
        disabled={!!partner && !covered}
        onPress={() => confirm(total, applied, selected?.name)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stack: { gap: 14 },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 22,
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
