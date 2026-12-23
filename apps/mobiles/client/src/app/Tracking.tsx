import React, { useState } from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { Avatar, Badge, Button, Card, Text } from '../components';
import { colors as c, radius, spacing } from '../design/theme';

import { Job, Visit, dispatch, drivers } from '../lib/dispatch';
import { Fade, Timeline, Skeleton, Spinner } from '../components/Feedback';
import { MapView } from '../components/MapView';
import { Breakdown } from './Order';
import { Winter } from '../components/Art';
const caption =
  'Mon entrée est dégagée grâce à Pelleto ! Voici mon lien de parrainage pour ton premier déneigement.';
import { referralLink } from './Invite';

export function Tracking({
  job,
  now,
  onAdvance,
  receipt,
  again,
  record,
}: {
  job: Job;
  now: number;
  onAdvance: () => void;
  receipt?: Visit;
  again: () => void;
  record: () => void;
}) {
  const [sharing, setSharing] = useState(false);
  const { stage, eta, progress } = dispatch(job, now);
  const driver = drivers[job.driver];
  if (receipt)
    return (
      <Fade>
        <Text variant="h1">Entrée dégagée!</Text>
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
        <Winter />
        <Spinner />
        <Text variant="h2">On cherche une équipe près de {job.sector}…</Text>
        <Card>
          <Badge label={job.plan ? 'Contrat signé' : 'Demande confirmée'} />
          <Text variant="label">{job.address}</Text>
          <Skeleton />
        </Card>
        <Button
          variant="ghost"
          title="Simuler l’attribution"
          onPress={onAdvance}
        />
      </Fade>
    );
  return (
    <Fade key={stage < 0 ? 'match' : 'route'}>
      <View style={styles.row}>
        <Text variant="h1" style={styles.flex}>
          {stage < 0 ? 'Équipe trouvée!' : 'Suivi en direct'}
        </Text>
        {stage >= 0 && (
          <Badge
            label={eta ? eta + ' min' : stage === 2 ? 'En cours' : 'Sur place'}
          />
        )}
      </View>
      {stage >= 0 && <MapView sector={job.sector} progress={progress} />}
      <Card>
        <View style={styles.row}>
          <Avatar name={driver.name} />
          <View style={styles.flex}>
            <Text variant="title">
              {driver.name} · ★ {driver.rating}
            </Text>
            <Text variant="caption">{job.company}</Text>
            <Text color={c.muted} variant="caption">
              {driver.truck} ·{' '}
              {eta
                ? Math.max(0.1, 3.6 * (1 - progress))
                    .toFixed(1)
                    .replace('.', ',') + ' km'
                : 'À destination'}
            </Text>
          </View>
        </View>
        <View style={styles.rule} />
        <Text variant="label">{job.address}</Text>
        {stage < 0 ? (
          <Text variant="h2" color={c.cobalt}>
            Arrivée dans {eta} min
          </Text>
        ) : (
          <Timeline stage={stage} />
        )}
      </Card>
      <Button
        variant="secondary"
        title={
          [
            'Suivre le camion',
            'Simuler l’arrivée',
            'Commencer le déneigement',
            'Simuler la fin du passage',
          ][stage + 1]
        }
        onPress={onAdvance}
      />
      <Text variant="caption" color={c.muted}>
        Simulation accélérée · Le suivi avance automatiquement.
      </Text>
    </Fade>
  );
}
function Receipt({ visit }: { visit: Visit }) {
  return (
    <>
      <Text variant="h2">Reçu de paiement</Text>
      <Badge label={'Réf. ' + visit.id} />
      <View>
        <Text variant="title">{visit.company}</Text>
        <Text>
          {visit.plan ? 'Forfait ' + visit.plan : 'Déneigement ponctuel'}
        </Text>
        <Text>{visit.address}, Montréal</Text>
        <Text variant="caption" color={c.muted}>
          {visit.stamp}
        </Text>
      </View>
      <Breakdown price={visit.price} credit={visit.credit} receipt />
      <Text variant="caption">Visa •••• 4242 · Paiement simulé</Text>
      <Timeline stage={3} />
    </>
  );
}
const previous: Visit[] = [
  {
    id: 'PL-261219',
    stamp: '19 déc. 2026 · 07 h 24',
    address: '142 Rue Saint-Denis',
    company: 'Déneigement Boréal',
    price: 48,
    credit: 0,
  },
  {
    id: 'PL-261208',
    stamp: '8 déc. 2026 · 06 h 51',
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
      <Text variant="h1">Historique</Text>
      {[...visits, ...previous].map((visit) => (
        <Card key={visit.id}>
          <Proof stamp={visit.stamp} address={visit.address} />
          <View>
            <Text variant="title">{visit.company}</Text>
            <Text variant="caption" color={c.muted}>
              {visit.address}
            </Text>
          </View>
          <View style={styles.row}>
            <View style={styles.flex}>
              <Button
                variant="secondary"
                title="Reçu"
                onPress={() => setSelected({ visit, receipt: true })}
              />
            </View>
            <View style={styles.flex}>
              <Button
                title="Partager"
                onPress={() => setSelected({ visit, receipt: false })}
              />
            </View>
          </View>
        </Card>
      ))}
      {selected && (
        <VisitSheet
          record={record}
          visit={selected.visit}
          receipt={selected.receipt ? selected.visit : undefined}
          close={() => setSelected(undefined)}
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
}: {
  visit: Visit;
  receipt?: Visit;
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
    <Modal visible transparent animationType="fade" onRequestClose={close}>
      <View style={styles.backdrop}>
        <ScrollView
          style={styles.sheet}
          contentContainerStyle={styles.sheetContent}
        >
          {receipt ? (
            <Receipt visit={receipt} />
          ) : (
            <>
              <Text variant="h2">Ton entrée est prête !</Text>
              <Proof stamp={visit.stamp} address={visit.address} />
              <Text>{caption}</Text>
              <Text variant="caption" color={c.muted}>
                Seuls le message et ton lien seront partagés. Ton adresse et la
                photo restent privées.
              </Text>
              {fallback && (
                <View>
                  <Text variant="label">
                    Copie ton message pour le partager
                  </Text>
                  <Text selectable>{message}</Text>
                </View>
              )}
              <Button title="Partager" onPress={share} />
            </>
          )}
          <Button variant="ghost" title="Fermer" onPress={close} />
        </ScrollView>
      </View>
    </Modal>
  );
}
function Proof({ stamp, address }: { stamp: string; address: string }) {
  return (
    <View
      style={styles.proof}
      accessible
      accessibilityLabel={`Illustration d’une entrée déneigée, ${address}, ${stamp}`}
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 320 172"
        preserveAspectRatio="xMidYMid slice"
      >
        <Rect width={320} height={172} fill="#AECDF0" />
        <Circle cx={262} cy={43} r={25} fill="#FFEBB7" />
        <Path
          d="M0 76L50 37L92 70L148 30L207 82L256 64L320 42V120H0Z"
          fill="#8EAADA"
        />
        <Path d="M0 112Q62 90 162 107T320 90V172H0Z" fill={c.snow} />
        <Path d="M111 107H206L261 172H51Z" fill="#677DA0" />
        <Path
          d="M126 113L89 172M190 113L230 172"
          stroke="#8195B2"
          strokeWidth={10}
        />
        <Path d="M72 109V64L157 22L239 64V109Z" fill="#394F85" />
        <Path
          d="M64 63L157 18L247 63"
          stroke="white"
          strokeWidth={10}
          strokeLinejoin="round"
          fill="none"
        />
        <Path
          d="M111 109V68H205V109"
          fill="#C5DAF3"
          stroke={c.nuit}
          strokeWidth={3}
        />
        {[80, 90, 100].map((y) => (
          <Path key={y} d={`M113 ${y}h90`} stroke="#91AAD2" strokeWidth={2} />
        ))}
        {[89, 215, 151].map((x, i) => (
          <Rect
            key={x}
            x={x}
            y={i === 2 ? 43 : 73}
            width={12}
            height={15}
            rx={1}
            fill={c.window}
          />
        ))}
        {[26, 54, 258, 287, 305].map((x, i) => (
          <G key={x} transform={`translate(${x} ${i % 2 ? 31 : 48})`}>
            <Path
              d="M0 0L-16 34H-9L-24 62H-15L-29 85H29L15 62H24L9 34H16Z"
              fill="#225979"
            />
            <Path
              d="M-16 34L0 0L16 34L0 24ZM-24 62L-11 37L-9 48L2 53Z"
              fill="white"
            />
          </G>
        ))}
        <Path
          d="M0 116Q16 102 41 113Q75 96 102 115L42 172H0ZM320 116Q288 104 266 113Q235 99 214 114L272 172H320Z"
          fill="white"
        />
      </Svg>
      <View style={styles.watermark}>
        <Text variant="label" style={{ color: c.white }}>
          {address}
        </Text>
        <Text variant="caption" style={{ color: c.white }}>
          {stamp}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  flex: { flex: 1 },
  rule: { height: 1, backgroundColor: c.border },
  proof: {
    overflow: 'hidden',
    width: '100%',
    aspectRatio: 320 / 172,
    borderRadius: radius.small,
    backgroundColor: c.frost,
  },
  watermark: {
    position: 'absolute',
    bottom: spacing.sm,
    right: spacing.sm,
    left: spacing.sm,
    borderRadius: radius.small,
    backgroundColor: 'rgba(16,32,110,0.88)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8,22,64,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  sheet: {
    width: '100%',
    maxWidth: 460,
    maxHeight: '90%',
    flexGrow: 0,
    backgroundColor: c.white,
    borderRadius: radius.card,
  },
  sheetContent: { padding: spacing.xl, gap: spacing.lg },
});
