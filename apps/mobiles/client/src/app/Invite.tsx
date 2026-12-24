import { useState } from 'react';
import { Clipboard, Platform, Share, StyleSheet, View } from 'react-native';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  ListRow,
  Text,
  TextField,
} from '../components';
import { usable, type Method } from '../lib/payment';
import { MethodPicker } from './Payment';
import { colors } from '../design/theme';

const referralCode = 'THOMAS-4821';
export const referralLink = 'https://pelleto.ca/r/' + referralCode;
const friends = [
  ['Alex Gagnon', 'Invité'],
  ['Félix Tremblay', 'Inscrit'],
  ['Louis Bouchard', 'Récompensé'],
] as const;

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
      <Text selectable color={colors.accent}>
        {link}
      </Text>
      <Button
        title={channels ? 'Partager' : 'Partager le cadeau'}
        onPress={share}
      />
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
      <Card style={styles.hero}>
        <View style={{ flex: 1, gap: 4 }}>
          <Text color={colors.white} variant="label">
            Crédits disponibles
          </Text>
          <Text color={colors.white} variant="display">
            {credits} $
          </Text>
        </View>
      </Card>
      <Text color={colors.muted} style={{ paddingHorizontal: 16 }}>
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
      <Group
        title="Tes invitations"
        footer={count > 0 ? `Copies et partages du lien, ${count}` : undefined}
      >
        {friends.map(([name, status]) => (
          <ListRow
            key={name}
            left={<Avatar name={name} size={36} />}
            title={name}
            right={<Text color={colors.muted}>{status}</Text>}
          />
        ))}
      </Group>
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

export function Gift({ method, done }: { method: Method; done: () => void }) {
  const [chosen, setChosen] = useState(method);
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
            Ton cadeau est prêt
          </Text>
        </Card>
        <Text>
          Envoie ce lien à {recipient.trim()} pour lui offrir le cadeau.
        </Text>
        <Card>
          <Text variant="title">{plan.title}</Text>
          <Text>{note.trim()}</Text>
          <ShareLink
            link={link}
            message={`Pour ${recipient.trim()}, ${plan.title}\n${note.trim()}`}
          />
        </Card>
        <Button title="Retour à l’accueil" variant="secondary" onPress={done} />
      </>
    );
  if (review)
    return (
      <>
        <Text variant="h2">Vérifie ton cadeau</Text>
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
          <Text variant="h2">Total de {plan.price} $</Text>
          <Text variant="caption">
            Taxes incluses. Paiement simulé, aucun débit.
          </Text>
        </Card>
        <MethodPicker
          value={usable(chosen, plan.price)}
          onChange={setChosen}
          price={plan.price}
        />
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
      <Group title="Cadeau">
        {gifts.map((gift) => (
          <ListRow
            key={gift.title}
            title={gift.title}
            subtitle={gift.detail}
            right={<Text color={colors.muted}>{gift.price} $</Text>}
            checked={plan === gift}
            onPress={() => setPlan(gift)}
          />
        ))}
      </Group>
      <Group title="Pour qui?">
        <TextField
          label="Prénom"
          value={recipient}
          onChangeText={setRecipient}
          placeholder="Camille"
          maxLength={60}
        />
        <TextField
          label="Message"
          value={note}
          onChangeText={setNote}
          placeholder="Cet hiver, laisse ta pelle au chaud!"
          multiline
          maxLength={240}
        />
      </Group>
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
            1er prix : un Pass hiver{'\n'}2e prix : 5 déneigements
          </Text>
        </View>
      </Card>
      <Text variant="title">Tirage le 15 janvier 2027</Text>
      <Card>
        <Text variant="h2">Tes participations, {entered ? 3 : 2}</Text>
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
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
