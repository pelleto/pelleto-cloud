import React, { useState } from 'react';
import { Image, Platform, Share, StyleSheet, View } from 'react-native';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  ListRow,
  Text,
} from '../components';
import { colors as c, radius, spacing } from '../design/theme';

import { Job, Visit, dispatch, drivers } from '../lib/dispatch';
import { methodNames } from '../lib/payment';
import { Fade, Timeline, Skeleton, Spinner } from '../components/Feedback';
import { Sheet } from '../components/Sheet';
import { MapView } from '../components/MapView';
import garage from '../assets/garage.jpg';
import { Breakdown, money } from './Order';
const caption =
  'Mon entrée est dégagée grâce à Pelleto ! Voici mon lien de parrainage pour ton premier déneigement.';
import { referralLink } from './Invite';

export function Tracking({
  job,
  now,
  receipt,
  again,
  record,
}: {
  job: Job;
  now: number;
  receipt?: Visit;
  again: () => void;
  record: () => void;
}) {
  const [sharing, setSharing] = useState(false);
  const { stage, eta, progress, live } = dispatch(job, now);
  const driver = drivers[job.driver];
  if (receipt)
    return (
      <Fade>
        <Text variant="h1">Ton entrée est dégagée</Text>
        <Proof stamp={receipt.stamp} address={receipt.address} />
        <Card>
          <Receipt visit={receipt} />
        </Card>
        <Text variant="title">Partage le résultat avec tes proches</Text>
        <Button
          title="Partager avec mon lien"
          onPress={() => setSharing(true)}
        />
        <Button
          variant="secondary"
          title="Déneiger à nouveau"
          onPress={again}
        />
        {sharing && (
          <VisitSheet
            record={record}
            visit={receipt}
            close={() => setSharing(false)}
          />
        )}
      </Fade>
    );
  if (stage === -2)
    return (
      <Fade>
        <Spinner />
        <Text variant="h2">On cherche une équipe dans ton secteur</Text>
        <Card>
          <Badge label={job.plan ? 'Contrat signé' : 'Demande confirmée'} />
          <Text variant="label">{job.address}</Text>
          <Skeleton />
        </Card>
      </Fade>
    );
  return (
    <Fade key={stage < 0 ? 'match' : 'route'}>
      <View style={styles.row}>
        <Text variant="h1" style={styles.flex}>
          {stage < 0 ? 'Équipe trouvée' : live}
        </Text>
      </View>
      {stage >= 0 && (
        <View style={styles.map}>
          <MapView sector={job.sector} place={job.place} progress={progress} />
        </View>
      )}
      <Card>
        <View style={styles.row}>
          <Avatar name={driver.name} />
          <View style={styles.flex}>
            <Text variant="title">
              {driver.name}, ★ {driver.rating}
            </Text>
            <Text variant="caption">{job.company}</Text>
            <Text color={c.muted} variant="caption">
              {driver.truck},{' '}
              {eta
                ? Math.max(0.1, (job.place?.km ?? 1.5) * (1 - progress))
                    .toFixed(1)
                    .replace('.', ',') + ' km'
                : 'à destination'}
            </Text>
          </View>
        </View>
        <View style={styles.rule} />
        <Text variant="label">{job.address}</Text>
        {stage < 0 ? (
          <Text variant="h2" color={c.accent}>
            Arrivée dans {eta} min
          </Text>
        ) : (
          <Timeline stage={stage} />
        )}
      </Card>
    </Fade>
  );
}
function Receipt({ visit }: { visit: Visit }) {
  return (
    <>
      <Badge label={'Réf. ' + visit.id} />
      <View>
        <Text variant="title">{visit.company}</Text>
        <Text>
          {visit.plan
            ? 'Forfait ' + visit.plan
            : (visit.service ?? 'Déneigement ponctuel')}
        </Text>
        <Text>
          {visit.address}, {visit.city ?? 'Montréal'}
        </Text>
        <Text variant="caption" color={c.muted}>
          {visit.stamp}
        </Text>
      </View>
      <Breakdown price={visit.price} credit={visit.credit} receipt />
      <Text variant="caption">
        {methodNames[visit.method ?? 'card']}, paiement simulé
      </Text>
      <Timeline stage={3} />
    </>
  );
}
export const previous: Visit[] = [
  {
    id: 'PL-261219',
    stamp: '19 déc. 2026, 07 h 24',
    address: '142 Rue Saint-Denis',
    company: 'Déneigement Boréal',
    price: 48,
    credit: 0,
  },
  {
    id: 'PL-261208',
    stamp: '8 déc. 2026, 06 h 51',
    address: '142 Rue Saint-Denis',
    company: 'Équipe Nordik',
    price: 52,
    credit: 10,
  },
];

export function History({
  visits,
  record,
}: {
  visits: Visit[];
  record: () => void;
}) {
  const [selected, setSelected] = useState<{
    visit: Visit;
    receipt: boolean;
  }>();
  return (
    <>
      <Group title="Passages et reçus">
        {[...visits, ...previous].map((visit) => (
          <ListRow
            key={visit.id}
            title={visit.company}
            subtitle={visit.stamp + '\n' + visit.address}
            onPress={() => setSelected({ visit, receipt: true })}
            right={
              <Text color={c.muted}>{money(visit.price - visit.credit)}</Text>
            }
          />
        ))}
      </Group>
      {selected && (
        <VisitSheet
          record={record}
          visit={selected.visit}
          receipt={selected.receipt ? selected.visit : undefined}
          close={() => setSelected(undefined)}
          toShare={() => setSelected({ ...selected, receipt: false })}
        />
      )}
    </>
  );
}

function VisitSheet({
  record,
  visit,
  receipt,
  close,
  toShare,
}: {
  visit: Visit;
  receipt?: Visit;
  toShare?: () => void;
  close: () => void;
  record: () => void;
}) {
  const [fallback, setFallback] = useState(false);
  const message = `${caption}\n${referralLink}`;
  const share = async () => {
    try {
      if (Platform.OS === 'web') {
        if (navigator.share) {
          await navigator.share({ text: message });
          record();
        } else setFallback(true);
      } else if ((await Share.share({ message })).action === Share.sharedAction)
        record();
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError'))
        setFallback(true);
    }
  };
  return (
    <Sheet title={receipt ? 'Reçu' : 'Partager ce passage'} close={close}>
      {receipt ? (
        <>
          <Card>
            <Receipt visit={receipt} />
          </Card>
          {toShare && (
            <Button
              variant="secondary"
              title="Partager ce passage"
              onPress={toShare}
            />
          )}
        </>
      ) : (
        <>
          <Proof stamp={visit.stamp} address={visit.address} />
          <Text>{caption}</Text>
          <Text variant="caption" color={c.muted}>
            Seuls le message et ton lien seront partagés. Ton adresse et la
            photo restent privées.
          </Text>
          {fallback && (
            <View>
              <Text variant="label">Copie ton message pour le partager</Text>
              <Text selectable>{message}</Text>
            </View>
          )}
          <Button title="Partager" onPress={share} />
        </>
      )}
    </Sheet>
  );
}
// Sample picture until the pro app uploads the crew's own.
function Proof({ stamp, address }: { stamp: string; address: string }) {
  return (
    <View style={styles.proof}>
      <Image source={garage} style={styles.photo} resizeMode="cover" />
      <View style={styles.legend}>
        <Text variant="label">{address}</Text>
        <Text variant="caption" color={c.muted}>
          {stamp}, photo d’exemple
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  map: { overflow: 'hidden', borderRadius: radius.card },
  rule: { height: 1, backgroundColor: c.line },
  proof: {
    overflow: 'hidden',
    borderRadius: radius.card,
    backgroundColor: c.surface,
  },
  photo: { width: '100%', height: 220 },
  legend: { padding: 14 },
});
