import { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  TextStyle,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import {
  Badge,
  Button,
  Card,
  Chevron,
  Group,
  ListRow,
  Segmented,
  Text,
  Toggle,
} from '../components';
import { Icon } from '../components/Art';
import { methodNames, usable, type Method } from '../lib/payment';
import { MethodPicker } from './Payment';
import { colors, radius, typography } from '../design/theme';

export type OrderStep = 'partners' | 'detail' | 'contract' | 'pay';

type OrderProps = {
  step: OrderStep;
  address: string;
  sector: string;
  area: string;
  credits: number;
  company: string;
  plan?: string;
  next: (step: OrderStep, company?: string, plan?: string) => void;
  method: Method;
  confirm: (
    totalAfterCredit: number,
    applied: number,
    method: Method,
    plan?: string,
  ) => void;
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
};
export const companies: Company[] = [
  {
    name: 'Déneigement Boréal',
    rating: 4.9,
    count: 128,
    initials: 'DB',
    reviews: [
      '« À 6 h 30, je pouvais déjà sortir ma voiture. » Léa B.',
      '« Marc est revenu après la charrue, sans rappel. » Félix R.',
    ],
    zones: [plateau, 'Rosemont', 'Verdun'],
    minutes: 12,
    available: true,
    promo: 'Retour inclus',
    plans: plans(449, 569),
    about:
      'Depuis 2012, Marc et son équipe sillonnent les rues de Montréal avec des tracteurs compacts adaptés aux entrées étroites.',
    extra: 'Dégagement du banc de neige après le passage de la ville',
    color: '#107668',
  },
  {
    name: 'Équipe Nordik',
    rating: 4.8,
    count: 96,
    initials: 'EN',
    reviews: ['« Même le petit chemin jusqu’à ma porte est dégagé. » Lou G.'],
    zones: [plateau, 'Rosemont'],
    minutes: 24,
    available: true,
    plans: plans(495, 615),
    about:
      'Une entreprise familiale spécialisée dans les entrées résidentielles et les petits immeubles du quartier.',
    extra: 'Pelletage du trottoir privé jusqu’à la porte',
    color: '#3456D9',
  },
  {
    name: 'Neige Express',
    rating: 4.7,
    count: 83,
    initials: 'NE',
    reviews: ['« Ils ont mis du gravier sur la pente du garage. » Max T.'],
    zones: [plateau, 'Verdun'],
    minutes: 38,
    available: false,
    plans: plans(525, 655),
    about:
      'Ses équipes de nuit préparent les entrées avant le départ au travail et repassent après les fortes chutes.',
    extra: 'Épandage d’abrasif sur les plaques de glace',
    color: '#46507A',
  },
  {
    name: 'Pelle & Pin',
    initials: 'PP',
    color: '#A93813',
    rating: 4.9,
    count: 52,
    reviews: ['« Nos plates-bandes ont survécu à la grosse bordée ! » Kim J.'],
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
    reviews: ['« La photo m’a rassurée pendant mes vacances. » Sarah B.'],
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
    reviews: ['« Ils ont pris soin de ma clôture en bois. » René V.'],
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
      <Text variant="label" color={colors.white}>
        {partner.initials}
      </Text>
    </View>
  );
}

function Star() {
  return (
    <Svg width={13} height={13} viewBox="0 0 20 20">
      <Path
        fill="#FFC64B"
        d="M10 0l3 6.5 7 1-5 5 1 7-6-3.4-6 3.4 1-7-5-5 7-1Z"
      />
    </Svg>
  );
}

export function CompanyRow({
  partner,
  onPress,
}: {
  partner: Company;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.company,
        pressed && { backgroundColor: colors.pressed },
      ]}
    >
      <CompanyMark partner={partner} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text>{partner.name}</Text>
        <View style={[styles.row, { gap: 4 }]}>
          <Star />
          <Text variant="caption" color={colors.muted}>
            {partner.rating.toFixed(1).replace('.', ',')} ({partner.count}),{' '}
            {partner.available
              ? 'dans ' + partner.minutes + ' min'
              : 'sur réservation'}
          </Text>
        </View>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text>{money(partner.plans[0].price)}</Text>
        <Text variant="caption" color={colors.muted}>
          par saison
        </Text>
      </View>
      <Chevron />
    </Pressable>
  );
}

const sorts = ['Mieux notées', 'Moins chères', 'Disponibles'] as const;
const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

function Partners({
  sector,
  area,
  open,
}: {
  sector: string;
  area: string;
  open: (company: string) => void;
}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<(typeof sorts)[number]>(sorts[0]);
  const results = companies
    .filter(
      (item) =>
        item.zones.includes(sector) &&
        (sort !== 'Disponibles' || item.available) &&
        normalize(item.name).includes(normalize(query)),
    )
    .sort((a, b) =>
      sort === 'Moins chères'
        ? a.plans[0].price - b.plans[0].price
        : b.rating - a.rating || b.count - a.count,
    );
  return (
    <>
      <View style={styles.search}>
        <Icon name="search" size={20} weight={2.2} color={colors.muted} />
        <TextInput
          accessibilityLabel="Rechercher une entreprise"
          placeholder="Rechercher"
          placeholderTextColor={colors.muted}
          selectionColor={colors.accent}
          value={query}
          onChangeText={setQuery}
          style={styles.query}
        />
      </View>
      <Segmented options={sorts} value={sort} onChange={setSort} />
      <Group footer={`${area}. Prix par saison, frais et taxes inclus.`}>
        {results.map((item) => (
          <CompanyRow
            key={item.name}
            partner={item}
            onPress={() => open(item.name)}
          />
        ))}
        {results.length === 0 && (
          <Text style={{ padding: 20 }}>Aucune entreprise trouvée.</Text>
        )}
      </Group>
    </>
  );
}

function CompanyHeader({ partner }: { partner: Company }) {
  return (
    <View style={styles.row}>
      <CompanyMark partner={partner} />
      <View style={{ flex: 1, gap: 4 }}>
        <Text variant="title">{partner.name}</Text>
        <View style={styles.row}>
          <Star />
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
        {plan.name}, {money(plan.price)}
      </Text>
      <Text variant="caption" color={colors.muted}>
        De la signature au 15 avril 2027, taxes incluses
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
          <Icon name="check" size={18} />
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
        variant={total ? 'h2' : 'body'}
        color={value < 0 ? colors.accent : colors.text}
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
        Taxes illustratives, dollars canadiens
      </Text>
    </>
  );
}

export function Order({
  step,
  address,
  sector,
  area,
  credits,
  company,
  plan,
  method,
  next,
  confirm,
  edit,
}: OrderProps) {
  const [accepted, setAccepted] = useState(false);
  const [chosen, setChosen] = useState(method);
  const partner = companies.find((item) => item.name === company);
  const selected =
    partner?.plans.find((item) => item.name === plan) ?? partner?.plans[0];
  const covered = partner?.zones.includes(sector);
  const location = (
    <Group>
      <ListRow
        title={address}
        subtitle={area}
        onPress={edit}
        right={<Text color={colors.accent}>Modifier</Text>}
      />
    </Group>
  );

  if (step === 'partners') {
    return (
      <Partners
        sector={sector}
        area={area}
        open={(name) => next('detail', name)}
      />
    );
  }

  if (partner && step === 'detail') {
    return (
      <>
        <Card style={styles.stack}>
          <CompanyHeader partner={partner} />
          <Badge
            label={`Réponse en ${partner.minutes} min, ${partner.available ? 'disponible' : 'sur réservation'}`}
          />
          <Text>{partner.about}</Text>
          <Text variant="label">Secteurs desservis</Text>
          <Text color={colors.muted}>{partner.zones.join(', ')}</Text>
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
              title={`Choisir ${item.name}, ${money(item.price)}`}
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
          Paiement unique ou en 4 versements avec Klarna, sans renouvellement
          automatique. La signature et le paiement sont simulés.
        </Text>
        <Card style={styles.row}>
          <Text style={{ flex: 1 }}>
            J’accepte les conditions du contrat avec {company} et je signe
            électroniquement.
          </Text>
          <Toggle
            label="J’accepte et je signe"
            value={accepted}
            onChange={setAccepted}
          />
        </Card>
        <Button
          title="Continuer au paiement"
          disabled={!accepted || !covered}
          onPress={() => next('pay', company, selected.name)}
        />
      </>
    );
  }

  const price = selected?.price ?? 0;
  const paying = usable(chosen, price);
  const applied = Math.min(credits, price);
  const total = price - applied;
  return (
    <>
      <Card style={styles.stack}>
        <Text variant="title">{partner?.name ?? 'Déneigement ponctuel'}</Text>
        <Text color={colors.muted}>{address}</Text>
        <Badge label={selected ? 'Saison ' + selected.name : 'Un passage'} />
        <Breakdown price={price} credit={applied} />
      </Card>
      <View style={{ gap: 10 }}>
        <Text variant="title">Mode de paiement</Text>
        <MethodPicker
          value={paying}
          onChange={setChosen}
          price={price}
          total={total}
        />
        <Text variant="caption" color={colors.muted}>
          Paiement simulé, aucun débit réel.
        </Text>
      </View>
      <Button
        title={`Payer ${money(total)} avec ${paying === 'card' ? 'Visa' : methodNames[paying]}`}
        disabled={!!partner && !covered}
        onPress={() => confirm(total, applied, paying, selected?.name)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stack: { gap: 14 },
  company: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.fill,
  },
  query: {
    ...typography.body,
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    color: colors.text,
    ...(Platform.OS === 'web' &&
      ({ outlineStyle: 'none' } as unknown as TextStyle)),
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: radius.small,
    alignItems: 'center',
    justifyContent: 'center',
  },
  divider: { borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 14 },
});
