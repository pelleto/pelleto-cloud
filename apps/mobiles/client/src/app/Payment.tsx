import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Group, ListRow, Text } from '../components';
import { colors as c } from '../design/theme';
import { marks } from '../design/paymentMarks';
import {
  KLARNA_MINIMUM,
  methodNames,
  methodsFor,
  type Method,
} from '../lib/payment';

const brands: Record<Method, { mark: string; tile: string; size: number }> = {
  card: { mark: '#1434CB', tile: c.white, size: 32 },
  paypal: { mark: '#003087', tile: c.white, size: 20 },
  apple: { mark: '#000000', tile: c.white, size: 34 },
  google: { mark: '#3C4043', tile: c.white, size: 34 },
  klarna: { mark: '#0B051D', tile: '#FFA8CD', size: 17 },
};

export function PaymentMark({ method }: { method: Method }) {
  const { mark, tile, size } = brands[method];
  return (
    <View style={[s.tile, { backgroundColor: tile }]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path d={marks[method]} fill={mark} />
      </Svg>
    </View>
  );
}

function instalment(total: number) {
  return (total / 4).toFixed(2).replace('.', ',') + ' $';
}

// Radio list used at checkout and in the profile.
// `price` decides whether Klarna is offered, `total` is what is left after credits.
export function MethodPicker({
  value,
  onChange,
  price,
  total = price,
}: {
  value: Method;
  onChange: (method: Method) => void;
  price?: number;
  total?: number;
}) {
  const methods = methodsFor(price);
  return (
    <Group>
      {methods.map((method) => (
        <ListRow
          key={method}
          left={<PaymentMark method={method} />}
          title={methodNames[method]}
          subtitle={
            method === 'klarna' && total !== undefined
              ? `4 versements de ${instalment(total)}`
              : method === 'card'
                ? 'Expire 08/29'
                : undefined
          }
          checked={method === value}
          onPress={() => onChange(method)}
        />
      ))}
    </Group>
  );
}

export function PaymentSettings({
  method,
  save,
}: {
  method: Method;
  save: (method: Method) => void;
}) {
  return (
    <>
      <MethodPicker value={method} onChange={save} />
      <Group
        title="Payer en plusieurs fois"
        footer="Démo : aucun compte n’est relié et rien n’est débité."
      >
        <ListRow
          left={<PaymentMark method="klarna" />}
          title="Klarna"
          subtitle={`Offert au moment de payer un contrat de saison ou tout achat de ${KLARNA_MINIMUM} $ et plus.`}
        />
      </Group>
      <Text variant="caption" color={c.muted} style={{ paddingHorizontal: 16 }}>
        Le mode coché sera choisi d’avance à chaque commande. Tu peux en changer
        avant de payer.
      </Text>
    </>
  );
}

const s = StyleSheet.create({
  tile: {
    width: 46,
    height: 32,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: c.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
