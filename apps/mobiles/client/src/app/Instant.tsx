import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Button, Card, Group, ListRow, Segmented, Text } from '../components';
import { Icon } from '../components/Art';
import { LocationMap } from '../components/MapView';
import { NavBar } from '../components/Navigator';
import { Sheet } from '../components/Sheet';
import { applePayLettering } from '../design/paymentMarks';
import {
  colors as c,
  gutter,
  radius,
  safeBottom,
  safeTop,
} from '../design/theme';
import { methodNames, usable, type Method } from '../lib/payment';
import { memberPrice, perksOf, type Cards } from '../lib/memberships';
import type { Place } from '../lib/place';
import { Breakdown, companies, money } from './Order';
import { MethodPicker, PaymentMark } from './Payment';

// Example prices, taxes included.
const services = [
  { name: 'Entrée automobile', icon: 'car', price: 34.99 },
  { name: 'Trottoir', icon: 'walk', price: 19.99 },
  {
    name: 'Complet',
    detail: 'Entrée et trottoir',
    icon: 'layers',
    price: 49.99,
  },
] as const;
const frequencies = ['Une fois', 'Toute la saison'] as const;

export function Instant({
  address,
  place,
  area,
  sector,
  credits,
  method,
  cards,
  back,
  edit,
  season,
  confirm,
}: {
  address: string;
  place?: Place;
  area: string;
  sector: string;
  credits: number;
  method: Method;
  cards: Cards;
  back: () => void;
  edit: () => void;
  season: () => void;
  confirm: (
    total: number,
    applied: number,
    method: Method,
    service: string,
  ) => void;
}) {
  const [service, setService] = useState<(typeof services)[number]>(
    services[0],
  );
  const [frequency, setFrequency] =
    useState<(typeof frequencies)[number]>('Une fois');
  const seasonal = frequency === 'Toute la saison';
  const [scrolled, setScrolled] = useState(false);
  const [chosen, setChosen] = useState(method);
  const [details, setDetails] = useState(false);
  const [choosing, setChoosing] = useState(false);
  const price = memberPrice(service.price, cards);
  const paying = usable(chosen, price);
  const applied = Math.min(credits, price);
  const total = Math.round((price - applied) * 100) / 100;
  const perks = perksOf(total, cards);
  const cheapest = Math.min(
    ...companies
      .filter((company) => company.zones.includes(sector))
      .map((company) => company.plans[0].price),
  );
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={s.page}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={({ nativeEvent }) =>
          setScrolled(nativeEvent.contentOffset.y > 4)
        }
      >
        <View style={s.map}>
          <LocationMap sector={sector} place={place} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={'Modifier l’adresse, ' + address}
            onPress={edit}
            style={s.address}
          >
            <Icon name="pin" size={26} />
            <View style={{ flex: 1 }}>
              <Text>{address}</Text>
              <Text variant="caption" color={c.muted}>
                {area}
              </Text>
            </View>
            <Text color={c.accent}>Modifier</Text>
          </Pressable>
        </View>

        <Segmented
          options={frequencies}
          value={frequency}
          onChange={setFrequency}
        />

        {seasonal ? (
          <Card>
            <Text variant="title">Un contrat pour tout l’hiver</Text>
            <Text color={c.muted}>
              Une équipe passe à chaque bordée, sans que tu aies à y penser.
            </Text>
          </Card>
        ) : (
          <Group title="Service">
            {services.map((item) => (
              <ListRow
                key={item.name}
                left={<Icon name={item.icon} size={28} />}
                title={item.name}
                subtitle={'detail' in item ? item.detail : undefined}
                right={<Text color={c.muted}>{money(item.price)}</Text>}
                checked={item === service}
                onPress={() => setService(item)}
              />
            ))}
          </Group>
        )}
      </ScrollView>

      <View style={s.footer}>
        <View style={s.price}>
          <View>
            <Text variant="title">
              {seasonal ? 'À partir de' : 'Prix estimé'}
            </Text>
            <Text variant="caption" color={c.muted}>
              Taxes incluses, démo sans débit
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text variant="h1">{money(seasonal ? cheapest : total)}</Text>
            {seasonal ? (
              <Text variant="caption" color={c.muted}>
                pour la saison
              </Text>
            ) : (
              <Pressable
                accessibilityRole="button"
                hitSlop={12}
                onPress={() => setDetails(true)}
              >
                <Text variant="caption" color={c.accent}>
                  Voir les détails
                </Text>
              </Pressable>
            )}
          </View>
        </View>
        {!seasonal && perks && (
          <Text variant="caption" color={c.accent}>
            {perks}
          </Text>
        )}
        {!seasonal && (
          <>
            <Pressable
              accessibilityRole="button"
              onPress={() => setChoosing(true)}
              style={s.payment}
            >
              <PaymentMark method={paying} />
              <Text style={{ flex: 1 }}>{methodNames[paying]}</Text>
              <Text color={c.accent}>Changer</Text>
            </Pressable>
          </>
        )}
        {seasonal ? (
          <Button title="Voir les contrats" onPress={season} />
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Payer ${money(total)} avec ${methodNames[paying]}`}
            onPress={() => confirm(total, applied, paying, service.name)}
            style={({ pressed }) => [s.pay, pressed && { opacity: 0.8 }]}
          >
            <Text variant="title" color={c.inverse}>
              Payer avec{paying === 'apple' ? '' : ' ' + shortName(paying)}
            </Text>
            {paying === 'apple' && (
              <Svg width={58} height={33} viewBox="4 7.5 16 9">
                <Path d={applePayLettering} fill={c.inverse} />
              </Svg>
            )}
          </Pressable>
        )}
      </View>
      <NavBar title="Déneigement" back={back} scrolled={scrolled} />
      {details && (
        <Sheet title="Détails du prix" close={() => setDetails(false)}>
          <Card>
            <Breakdown price={price} credit={applied} />
          </Card>
        </Sheet>
      )}
      {choosing && (
        <Sheet title="Mode de paiement" close={() => setChoosing(false)}>
          <MethodPicker
            value={paying}
            price={price}
            onChange={(value) => {
              setChosen(value);
              setChoosing(false);
            }}
          />
        </Sheet>
      )}
    </View>
  );
}

function shortName(method: Method) {
  return method === 'card' ? 'Visa' : methodNames[method];
}

const s = StyleSheet.create({
  page: {
    paddingHorizontal: gutter,
    paddingTop: safeTop(66),
    paddingBottom: 24,
    gap: 20,
  },
  map: {
    overflow: 'hidden',
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  address: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 66,
    paddingHorizontal: gutter,
  },
  price: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  payment: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 44,
  },
  footer: {
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: safeBottom(20),
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: c.surface,
  },
  // Black on light, white on dark, like Apple's own Pay button.
  pay: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 25,
    backgroundColor: c.text,
  },
});
