import React, { useState } from 'react';
import { Modal, ScrollView, Share, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect, Text as MapLabel } from 'react-native-svg';
import { Avatar, Badge, Button, Card, Text } from '../components';
import { colors as c, radius, spacing } from '../design/theme';

export type Visit = {
  address: string;
  company: string;
  price: number;
  credit: number;
  stamp: string;
};

const milestones = ['En route', 'Sur place', 'Terminé'];
const caption =
  'Mon entrée est dégagée grâce à Pelleto ! Voici mon lien de parrainage pour ton premier déneigement.';
const referralLink = 'https://pelleto.ca/r/THOMAS-4821';

type TrackingProps = Pick<Visit, 'company' | 'address'> & {
  stage: number;
  onAdvance: () => void;
  stamp?: string;
};

export function Tracking({
  address,
  company,
  stage,
  onAdvance,
  stamp,
}: TrackingProps) {
  const [sharing, setSharing] = useState(false);
  const done = stage === 2;
  return (
    <>
      <View style={styles.row}>
        <Text variant="h1" style={styles.flex}>
          Suivi en direct
        </Text>
        <Badge label={milestones[stage]} />
      </View>
      <View>
        <RouteMap stage={stage} />
        <View style={styles.eta}>
          <Text variant="h2">{['12 min', '5 min', 'Terminé'][stage]}</Text>
          <Text variant="caption" color={c.muted}>
            {['avant l’arrivée', 'avant la fin', 'entrée dégagée'][stage]}
          </Text>
        </View>
      </View>
      <Card>
        <View style={styles.row}>
          <Avatar name="Marc Lavoie" />
          <View style={styles.flex}>
            <Text variant="title">Marc Lavoie</Text>
            <Text variant="caption" color={c.muted}>
              {company}
            </Text>
          </View>
        </View>
        <View style={styles.rule} />
        <Text variant="label">{address}</Text>
        <View style={styles.progress}>
          {milestones.map((name, i) => (
            <View style={styles.step} key={name}>
              <View
                style={[
                  styles.track,
                  {
                    backgroundColor:
                      i > stage
                        ? c.border
                        : i < stage || done
                          ? c.success
                          : c.cobalt,
                  },
                ]}
              />
              <Text variant="caption" color={i === stage ? c.cobalt : c.muted}>
                {name}
              </Text>
            </View>
          ))}
        </View>
      </Card>
      <Button
        variant={done ? 'primary' : 'secondary'}
        title={
          ['Simuler l’arrivée', 'Simuler la fin du passage', 'Voir la preuve'][
            stage
          ]
        }
        onPress={() => {
          if (stage >= 1) setSharing(true);
          if (!done) onAdvance();
        }}
      />
      <Text variant="caption" color={c.muted}>
        Carte et heures d’arrivée simulées.
      </Text>
      {sharing && (
        <VisitSheet
          stamp={stamp ?? 'Aujourd’hui'}
          close={() => setSharing(false)}
        />
      )}
    </>
  );
}

const previous: Visit[] = [
  {
    stamp: '19 déc. 2026 · 07 h 24',
    address: '142 Rue Saint-Denis',
    company: 'Déneigement Boréal',
    price: 48,
    credit: 0,
  },
  {
    stamp: '8 déc. 2026 · 06 h 51',
    address: '142 Rue Saint-Denis',
    company: 'Neige Laurentienne',
    price: 52,
    credit: 10,
  },
];

export function History({ visits }: { visits: Visit[] }) {
  const [selected, setSelected] = useState<{
    visit: Visit;
    receipt: boolean;
  }>();
  return (
    <>
      <Text variant="h1">Historique</Text>
      {[...visits, ...previous].map((visit, i) => (
        <Card key={i}>
          <Proof stamp={visit.stamp} />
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
          stamp={selected.visit.stamp}
          receipt={selected.receipt ? selected.visit : undefined}
          close={() => setSelected(undefined)}
        />
      )}
    </>
  );
}

function VisitSheet({
  stamp,
  receipt,
  close,
}: {
  stamp: string;
  receipt?: Visit;
  close: () => void;
}) {
  const [fallback, setFallback] = useState(false);
  const message = `${caption}\n${referralLink}`;
  const share = async () => {
    try {
      await Share.share({ message });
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
            <>
              <Text variant="h2">Reçu de paiement</Text>
              <Badge label="Paiement simulé" />
              <View>
                <Text variant="title">{receipt.company}</Text>
                <Text>{receipt.address}</Text>
                <Text variant="caption" color={c.muted}>
                  {stamp}
                </Text>
              </View>
              <View style={styles.rule} />
              <View style={styles.row}>
                <Text style={styles.flex}>Service de déneigement</Text>
                <Text>{receipt.price} $</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.flex}>Crédit appliqué</Text>
                <Text>−{receipt.credit} $</Text>
              </View>
              <View style={styles.row}>
                <Text variant="title" style={styles.flex}>
                  Total payé
                </Text>
                <Text variant="title">{receipt.price - receipt.credit} $</Text>
              </View>
            </>
          ) : (
            <>
              <Text variant="h2">Ton entrée est prête !</Text>
              <Proof stamp={stamp} />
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
function RouteMap({ stage }: { stage: number }) {
  const arrived = stage > 0;
  return (
    <View
      style={styles.map}
      accessible
      accessibilityLabel={
        arrived ? 'Camion à destination' : 'Camion en route vers la maison'
      }
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 352 252"
        preserveAspectRatio="xMidYMid slice"
      >
        <Rect width={352} height={252} fill="#E3EAF8" />
        <G transform="rotate(-18 176 126)">
          <Rect x={7} y={32} width={76} height={62} rx={8} fill="#C0E5D6" />
          <Rect x={261} y={161} width={82} height={61} rx={8} fill="#C0E5D6" />
          {[-18, 45, 117, 197, 277, 357].map((x) => (
            <Path
              key={x}
              d={`M${x} -60v390`}
              stroke="#F7F9FF"
              strokeWidth={4}
            />
          ))}
          {[0, 84, 156, 236, 316, 396].map((x) => (
            <Path
              key={x}
              d={`M${x} -60v390`}
              stroke="white"
              strokeWidth={x === 156 ? 14 : 8}
            />
          ))}
          {[-32, 30, 96, 158, 224, 288].map((y) => (
            <Path
              key={y}
              d={`M-50 ${y}h460`}
              stroke="white"
              strokeWidth={y === 158 ? 14 : 8}
            />
          ))}
          <MapLabel x={-4} y={126} fontSize={10} fill="#7486A7">
            Rue Berri
          </MapLabel>
          <MapLabel x={178} y={185} fontSize={10} fill="#7486A7">
            Rue Saint-Denis
          </MapLabel>
          <MapLabel x={96} y={11} fontSize={10} fill="#7486A7">
            Av. du Mont-Royal
          </MapLabel>
          <Path
            d="M54 158H149Q156 158 156 151V103Q156 96 163 96H283"
            fill="none"
            stroke={arrived ? c.success : c.cobalt}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <Circle
            cx={54}
            cy={158}
            r={6}
            fill={c.nuit}
            stroke="white"
            strokeWidth={3}
          />
        </G>
        <G transform="translate(268 64)">
          <Path
            d="M0 0C-6 -8 -19 -17 -19 -29A19 19 0 1 1 19 -29C19 -17 6 -8 0 0Z"
            fill={c.plough}
            stroke="white"
            strokeWidth={3}
          />
          <Path d="M-9 -29L0 -37L9 -29V-21H3V-27H-3V-21H-9Z" fill="white" />
        </G>
        <G transform={arrived ? 'translate(239 74)' : 'translate(99 185)'}>
          <Circle r={35} fill={c.cobalt} opacity={0.12} />
          <Circle r={24} fill={c.cobalt} stroke="white" strokeWidth={3} />
          <Path d="M-15 -5H-5V-10H5L11 0V6H-15Z" fill="white" />
          <Path d="M-2 -7H3L7 0H-2Z" fill={c.window} />
          <Path d="M12 0L17 8H10Z" fill={c.plough} />
          {[-9, 5].map((x) => (
            <Circle
              key={x}
              cx={x}
              cy={6}
              r={4}
              fill={c.nuit}
              stroke="white"
              strokeWidth={1.5}
            />
          ))}
        </G>
      </Svg>
    </View>
  );
}

function Proof({ stamp }: { stamp: string }) {
  return (
    <View
      style={styles.proof}
      accessible
      accessibilityLabel={`Illustration d’une entrée déneigée, ${stamp}`}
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
          Déneigé par Pelleto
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
  map: {
    borderRadius: radius.card,
    overflow: 'hidden',
    width: '100%',
    aspectRatio: 352 / 252,
    backgroundColor: c.frost,
  },
  eta: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    backgroundColor: c.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.small,
  },
  progress: { flexDirection: 'row', gap: spacing.xs },
  step: { flex: 1, gap: spacing.sm, alignItems: 'center' },
  track: { height: 5, borderRadius: radius.pill, width: '100%' },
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
