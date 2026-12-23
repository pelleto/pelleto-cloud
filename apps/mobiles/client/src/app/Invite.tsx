import { useState } from 'react';
import { Clipboard, Platform, Share, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import {
  Avatar,
  Badge,
  Button,
  Card,
  SectionHeader,
  Text,
  TextField,
} from '../components';
import { colors } from '../design/theme';

const referralCode = 'THOMAS-4821';
export const referralLink = 'https://pelleto.ca/r/' + referralCode;
const friends = [
  ['Alex Gagnon', 'Invité'],
  ['Félix Tremblay', 'Inscrit'],
  ['Louis Bouchard', 'Récompensé'],
] as const;

function Parcel() {
  return (
    <Svg width={94} height={88} viewBox="0 0 100 94">
      <Circle cx={50} cy={47} r={41} fill={colors.white} opacity={0.12} />
      <G transform="rotate(-10 50 48)">
        <Path
          d="M50 35C14 36 32 4 44 24L50 35C84 37 70 5 56 24Z"
          stroke={colors.window}
          strokeWidth={5}
          fill="none"
        />
        <Rect x={25} y={39} width={50} height={38} rx={6} fill={colors.frost} />
        <Rect x={20} y={33} width={60} height={14} rx={4} fill={colors.white} />
        <Path d="M44 33H56V77H44Z" fill={colors.orange} />
      </G>
      <Path
        d="M13 13V27M6 20H20M89 55V65M84 60H94"
        stroke={colors.window}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Circle cx={82} cy={15} r={3} fill={colors.white} />
      <Circle cx={18} cy={78} r={2.5} fill={colors.white} />
    </Svg>
  );
}

// Channel buttons use the system chooser, without provider SDKs or contact access.
function ShareLink({
  link,
  message,
  channels = false,
  record,
}: {
  link: string;
  message: string;
  channels?: boolean;
  record?: () => void;
}) {
  const [feedback, setFeedback] = useState('');
  async function copy() {
    try {
      if (Platform.OS === 'web') await navigator.clipboard.writeText(link);
      else Clipboard.setString(link);
      record?.();
      setFeedback('Lien copié.');
    } catch {
      setFeedback('Sélectionne le lien ci-dessus pour le copier.');
    }
  }
  async function share() {
    setFeedback('');
    const text = message + '\n' + link;
    try {
      if (Platform.OS !== 'web') {
        if (
          (await Share.share({ message: text })).action === Share.sharedAction
        )
          record?.();
      } else if (navigator.share) {
        await navigator.share({ text });
        record?.();
      } else await copy();
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setFeedback('Partage indisponible. Copie le lien pour l’envoyer.');
    }
  }
  return (
    <>
      <Text selectable color={colors.cobalt}>
        {link}
      </Text>
      {channels ? (
        <>
          <Text variant="caption" color={colors.muted}>
            Choisis ton application dans le menu de partage.
          </Text>
          <View style={styles.channels}>
            {['Facebook', 'Messenger', 'SMS', 'WhatsApp'].map((name) => (
              <View key={name} style={styles.channel}>
                <Button title={name} onPress={share} variant="secondary" />
              </View>
            ))}
          </View>
        </>
      ) : (
        <Button title="Partager le cadeau" onPress={share} />
      )}
      <Button title="Copier le lien" onPress={copy} variant="ghost" />
      {feedback ? (
        <Text accessibilityLiveRegion="polite" variant="caption">
          {feedback}
        </Text>
      ) : null}
    </>
  );
}

export function Invite({
  credits,
  count,
  record,
}: {
  credits: number;
  count: number;
  record: () => void;
}) {
  return (
    <>
      <Text variant="h1">Parrainage</Text>
      <Card style={styles.hero}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text color={colors.white} variant="label">
            Crédits disponibles
          </Text>
          <Text color={colors.white} variant="display">
            {credits} $
          </Text>
        </View>
        <Parcel />
      </Card>
      <SectionHeader title="Comment ça marche?" />
      <Text>
        Partage ton lien. Ton ami reçoit 10 % de rabais sur son premier
        déneigement ou contrat. Dès son premier paiement, tu reçois 10 $ de
        crédit.
      </Text>
      <Card>
        <Text variant="label" color={colors.muted}>
          Ton code de parrainage
        </Text>
        <Text variant="h2" selectable>
          {referralCode}
        </Text>
        <ShareLink
          channels
          record={record}
          link={referralLink}
          message="Profite de 10 % de rabais sur ton premier déneigement ou contrat avec Pelleto!"
        />
      </Card>
      <SectionHeader title="Tes invitations" />
      {count > 0 && (
        <Text variant="caption">Copies et partages du lien · {count}</Text>
      )}
      <Card>
        {friends.map(([name, status]) => (
          <View key={name} style={styles.row}>
            <Avatar name={name} />
            <Text style={{ flex: 1 }} variant="label">
              {name}
            </Text>
            <Badge label={status} />
          </View>
        ))}
      </Card>
    </>
  );
}

const gifts = [
  {
    title: 'Déneigement ponctuel',
    price: 45,
    detail: 'Un passage, à la date de son choix.',
  },
  {
    title: 'Pass hiver',
    price: 425,
    detail: 'Toute la saison, jusqu’au 15 avril 2027.',
  },
];

export function Gift({ done }: { done: () => void }) {
  const [plan, setPlan] = useState(gifts[0]);
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');
  const [review, setReview] = useState(false);
  const [link, setLink] = useState('');
  if (link)
    return (
      <>
        <Card style={styles.hero}>
          <Text variant="h2" color={colors.white} style={{ flex: 1 }}>
            Ton cadeau est prêt!
          </Text>
          <Parcel />
        </Card>
        <Text>
          Envoie ce lien à {recipient.trim()} pour lui offrir le cadeau.
        </Text>
        <Card>
          <Text variant="title">{plan.title}</Text>
          <Text>{note.trim()}</Text>
          <ShareLink
            link={link}
            message={`Pour ${recipient.trim()} · ${plan.title}\n${note.trim()}`}
          />
        </Card>
        <Button title="Retour à l’accueil" variant="secondary" onPress={done} />
      </>
    );
  if (review)
    return (
      <>
        <Text variant="h1">Vérifie ton cadeau</Text>
        <Card>
          <Text variant="title">Pour {recipient.trim()}</Text>
          <Text>{plan.title}</Text>
          <Text color={colors.muted}>« {note.trim()} »</Text>
          <Button
            title="Modifier"
            variant="ghost"
            onPress={() => setReview(false)}
          />
        </Card>
        <Card>
          <Text variant="label">Visa •••• 4242</Text>
          <Text variant="h2">Total de {plan.price} $</Text>
          <Text variant="caption">
            Taxes incluses. Paiement simulé, aucun débit.
          </Text>
        </Card>
        <Button
          title={`Payer ${plan.price} $ et créer le lien`}
          onPress={() =>
            setLink('https://pelleto.ca/cadeau/demo-' + Date.now().toString(36))
          }
        />
      </>
    );
  return (
    <>
      <Text variant="h1">Offrir un déneigement</Text>
      {gifts.map((gift) => (
        <Card
          key={gift.title}
          onPress={() => setPlan(gift)}
          style={plan === gift ? styles.selected : undefined}
        >
          <View style={styles.row}>
            <Text style={{ flex: 1 }} variant="title">
              {gift.title}
            </Text>
            <Text variant="title">{gift.price} $</Text>
          </View>
          <Text color={colors.muted}>{gift.detail}</Text>
          {plan === gift && <Badge label="Sélectionné" />}
        </Card>
      ))}
      <TextField
        label="Destinataire"
        value={recipient}
        onChangeText={setRecipient}
        placeholder="Camille"
        maxLength={60}
      />
      <TextField
        label="Ton message"
        value={note}
        onChangeText={setNote}
        placeholder="Cet hiver, laisse ta pelle au chaud!"
        multiline
        maxLength={240}
      />
      <Button
        title="Continuer au paiement"
        disabled={!recipient.trim() || !note.trim()}
        onPress={() => setReview(true)}
      />
    </>
  );
}

// Product gate: activation requires an RACJ filing and legal review of the final rules.
// The prototype records no real entries and has no connection to checkout or credits.
export const CAMPAIGN_ENABLED = false;

export function Campaign() {
  const [rules, setRules] = useState(false);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);
  const [entered, setEntered] = useState(false);
  if (!CAMPAIGN_ENABLED) return null;
  if (rules)
    return (
      <>
        <Text variant="h1">Règlement du concours</Text>
        <Card>
          <Text variant="title">Aperçu seulement</Text>
          <Text>
            Le règlement officiel et les conditions d’admissibilité seront
            publiés avant l’ouverture. Aucune participation réelle n’est
            enregistrée.
          </Text>
        </Card>
        <Button title="Retour au concours" onPress={() => setRules(false)} />
      </>
    );
  return (
    <>
      <Text variant="h1">Loterie hivernale</Text>
      <Card style={styles.hero}>
        <View style={{ flex: 1, gap: 8 }}>
          <Text variant="h2" color={colors.white}>
            Un hiver sans pelle
          </Text>
          <Text color={colors.white}>
            1er prix · Un Pass hiver{'\n'}2e prix · 5 déneigements
          </Text>
        </View>
        <Parcel />
      </Card>
      <Text variant="title">Tirage le 15 janvier 2027</Text>
      <Card>
        <Text variant="h2">Tes participations · {entered ? 3 : 2}</Text>
        <Text>
          2 bonus pour tes invitations gratuites. Aucun achat requis pour toi ou
          tes amis.
        </Text>
        {entered ? (
          <Badge label="Participation gratuite confirmée" />
        ) : (
          <>
            <Text variant="title">Participe gratuitement</Text>
            <Text>
              Aucune invitation nécessaire. Réponds à la question d’habileté.
            </Text>
            <TextField
              label="Combien font (8 × 3) − 5?"
              keyboardType="number-pad"
              value={answer}
              onChangeText={(value) => {
                setAnswer(value);
                setError(false);
              }}
            />
            {error && (
              <Text accessibilityRole="alert">
                Réponse incorrecte. Essaie de nouveau.
              </Text>
            )}
            <Button
              title="Valider ma participation gratuite"
              disabled={!answer.trim()}
              onPress={() =>
                answer.trim() === '19' ? setEntered(true) : setError(true)
              }
            />
          </>
        )}
      </Card>
      <Button
        title="Règlement du concours"
        variant="secondary"
        onPress={() => setRules(true)}
      />
      <Text variant="caption" color={colors.muted}>
        Démonstration seulement. Aucun tirage réel.
      </Text>
    </>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.cobalt,
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  channels: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  channel: { flexBasis: '46%', flexGrow: 1 },
  selected: {
    borderWidth: 1.5,
    borderColor: colors.cobalt,
    backgroundColor: colors.frost,
  },
});
