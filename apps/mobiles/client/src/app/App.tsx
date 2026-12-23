import { useEffect, useState } from 'react';
import {
  BackHandler,
  Platform,
  Pressable,
  View,
  ScrollView,
  Switch,
  StyleSheet,
} from 'react-native';
import {
  Avatar,
  Badge,
  Button,
  Card,
  ListRow,
  Screen,
  Text,
  TextField,
} from '../components';
import { Icon, Winter } from '../components/Art';
import { colors as c } from '../design/theme';
import { Order, OrderStep } from './Order';
import { Tracking, History, Visit } from './Tracking';
import { Gift, Invite, Campaign, CAMPAIGN_ENABLED } from './Invite';

const tabs = ['Accueil', 'Suivi', 'Historique', 'Profil'] as const;
type Tab = (typeof tabs)[number];
type Flow =
  OrderStep | 'address' | 'gift' | 'invite' | 'campaign' | 'confirmed';
type Page = { name: Flow; company?: string };
type Job = Omit<Visit, 'stamp'> & { stage: number; season: boolean };
const statuses = ['En route', 'Sur place', 'Terminé'];
function sectorOf(street: string) {
  if (/beaubien|masson|rosemont/i.test(street)) return 'Rosemont';
  if (/wellington|verdun/i.test(street)) return 'Verdun';
  return 'Le Plateau-Mont-Royal';
}

function Brand() {
  return (
    <View style={styles.line}>
      <View style={styles.mark}>
        <Icon name="flake" color="white" size={26} />
      </View>
      <Text variant="h2" color={c.cobalt} style={{ letterSpacing: -1 }}>
        Pelleto
      </Text>
    </View>
  );
}

function Address({
  address,
  save,
  first,
}: {
  address: string;
  save: (value: string) => void;
  first: boolean;
}) {
  const [value, setValue] = useState(address);
  const valid = /^\d+[a-z]?\s+.{3,}$/i.test(value.trim());
  return (
    <>
      {first && (
        <>
          <Brand />
          <Winter />
        </>
      )}
      <View style={{ gap: 8 }}>
        <Text variant="h1">Où faut-il déneiger?</Text>
        <Text color={c.muted}>
          On repère les équipes disponibles près de chez vous à Montréal.
        </Text>
      </View>
      <TextField
        label="Adresse de service"
        autoComplete="street-address"
        value={value}
        onChangeText={setValue}
        placeholder="142 Rue Saint-Denis"
        returnKeyType="done"
      />
      {valid ? (
        <View style={styles.line}>
          <Icon name="Suivi" size={21} />
          <View style={{ flex: 1 }}>
            <Text variant="caption" color={c.muted}>
              Secteur détecté
            </Text>
            <Text variant="label">{sectorOf(value)}</Text>
          </View>
        </View>
      ) : (
        <Text variant="caption" color={c.muted}>
          Indiquez le numéro et la rue.
        </Text>
      )}
      <Button
        disabled={!valid}
        title="Confirmer l’adresse"
        onPress={() => save(value.trim())}
      />
    </>
  );
}

function Home({
  address,
  job,
  open,
  tab,
}: {
  address: string;
  job?: Job;
  open: (name: Flow) => void;
  tab: (name: Tab) => void;
}) {
  const active = job && job.stage < 2;
  return (
    <>
      <View style={styles.between}>
        <Brand />
        <Pressable
          accessibilityLabel="Ouvrir le profil"
          onPress={() => tab('Profil')}
        >
          <Avatar name="Thomas Roy" />
        </Pressable>
      </View>
      <View style={{ gap: 6 }}>
        <Text variant="h1">Bonjour Thomas!</Text>
        <Pressable style={styles.line} onPress={() => open('address')}>
          <Icon name="Suivi" size={18} />
          <Text color={c.muted} variant="label" style={{ flexShrink: 1 }}>
            {address} · Montréal
          </Text>
          <Text color={c.cobalt}>⌄</Text>
        </Pressable>
      </View>
      {active && (
        <Card onPress={() => tab('Suivi')}>
          <View style={styles.between}>
            <Badge label={statuses[job.stage]} />
            <Icon name="arrow" />
          </View>
          <Text variant="title">
            {job.stage === 0
              ? 'Marc arrive dans 12 min'
              : 'Marc déneige votre entrée'}
          </Text>
          <Text variant="caption">
            {job.address} · {job.company}
          </Text>
        </Card>
      )}
      <Card
        style={{ backgroundColor: c.cobalt }}
        onPress={() => open('estimate')}
      >
        <View style={styles.between}>
          <Icon name="flake" size={34} color="white" />
          <Icon name="arrow" color="white" />
        </View>
        <View style={{ gap: 4 }}>
          <Text variant="h2" color="white">
            Déneiger maintenant
          </Text>
          <Text color={c.frost}>Un seul passage · 49 $ sans contrat</Text>
        </View>
      </Card>
      <Card onPress={() => open('partners')}>
        <View style={styles.between}>
          <Badge label="Pour la saison" />
          <Icon name="arrow" />
        </View>
        <View style={{ gap: 4 }}>
          <Text variant="h2">Trouver une entreprise</Text>
          <Text color={c.muted}>Comparez les équipes de votre secteur.</Text>
        </View>
      </Card>
      <Pressable
        style={[
          styles.line,
          { padding: 15, backgroundColor: c.frost, borderRadius: 16 },
        ]}
        onPress={() => open('invite')}
      >
        <Icon name="gift" />
        <Text style={{ flex: 1 }} variant="label" color={c.cobalt}>
          Partage ton lien, gagne des crédits
        </Text>
        <Icon name="arrow" size={19} />
      </Pressable>
      {CAMPAIGN_ENABLED && (
        <Card onPress={() => open('campaign')}>
          <Text variant="title">
            Loterie hivernale · Participation gratuite
          </Text>
        </Card>
      )}
      <Button
        variant="ghost"
        title="Offrir un déneigement"
        onPress={() => open('gift')}
      />
    </>
  );
}
function timestamp() {
  const date = new Date();
  return (
    date.toLocaleDateString('fr-CA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }) +
    ' · ' +
    date.getHours() +
    ' h ' +
    String(date.getMinutes()).padStart(2, '0')
  );
}

export function App() {
  const [ready, setReady] = useState(false);
  const [address, setAddress] = useState('142 Rue Saint-Denis');
  const [tab, setTab] = useState<Tab>('Accueil');
  const [stack, setStack] = useState<Page[]>([]);
  const [credits, setCredits] = useState(25);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [alerts, setAlerts] = useState([true, true]);
  const page = stack[stack.length - 1];
  const job = jobs[0];
  const go = (name: Tab) => {
    setStack([]);
    setTab(name);
  };
  const open = (name: Flow, company?: string) =>
    setStack((prev) => [...prev, { name, company }]);
  const back = () => {
    if (page?.name === 'confirmed') go('Accueil');
    else setStack((prev) => prev.slice(0, -1));
  };
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (page) back();
      else if (tab !== 'Accueil') go('Accueil');
      else return false;
      return true;
    });
    return () => listener.remove();
  });
  function confirm(total: number, applied: number) {
    const nextJob = {
      address,
      company: page.company || 'Déneigement Boréal',
      price: total + applied,
      credit: applied,
      stage: 0,
      season: !!page.company,
    };
    // A second demo order waits behind the current dispatch.
    setJobs((prev) => [...prev.filter((item) => item.stage < 2), nextJob]);
    setCredits(credits - applied);
    setStack([{ name: 'confirmed', company: page.company }]);
  }
  function advance() {
    if (job.stage === 1)
      setVisits((prev) => [{ ...job, stamp: timestamp() }, ...prev]);
    setJobs((prev) => [{ ...job, stage: job.stage + 1 }, ...prev.slice(1)]);
  }
  function content() {
    if (!ready || page?.name === 'address')
      return (
        <Address
          address={address}
          first={!ready}
          save={(value) => {
            setAddress(value);
            setReady(true);
            back();
          }}
        />
      );
    if (page) {
      switch (page.name) {
        case 'invite':
          return <Invite credits={credits} />;
        case 'gift':
          return <Gift done={() => go('Accueil')} />;
        case 'campaign':
          return CAMPAIGN_ENABLED ? <Campaign /> : null;
        case 'confirmed': {
          const order = jobs[jobs.length - 1];
          return (
            <>
              <Winter />
              <Badge label="Paiement simulé" />
              <Text variant="h1">
                {order.season ? 'Contrat signé!' : 'Demande confirmée!'}
              </Text>
              <Text>
                {order.company} · {order.address}
              </Text>
              <Text color={c.muted}>
                {order.price - order.credit} $ payés avec Visa •••• 4242.{' '}
                {jobs.length > 1
                  ? 'Votre passage est en file d’attente.'
                  : 'Marc Lavoie se dirige vers votre entrée.'}
              </Text>
              <Button
                title="Suivre le déneigement"
                onPress={() => go('Suivi')}
              />
            </>
          );
        }
        default:
          return (
            <Order
              key={page.name}
              step={page.name}
              address={address}
              sector={sectorOf(address)}
              company={page.company || ''}
              credits={credits}
              next={open}
              confirm={confirm}
              edit={() => open('address')}
            />
          );
      }
    }
    switch (tab) {
      case 'Accueil':
        return (
          <Home
            address={address}
            job={jobs.find((item) => item.stage < 2)}
            open={open}
            tab={go}
          />
        );
      case 'Suivi':
        return job ? (
          <>
            <Tracking
              address={job.address}
              company={job.company}
              stage={job.stage}
              onAdvance={advance}
              stamp={visits[0]?.stamp}
            />
            {jobs.length > 1 && (
              <Button
                variant="secondary"
                title={
                  job.stage === 2
                    ? 'Suivre le prochain passage'
                    : 'Passage suivant en attente'
                }
                disabled={job.stage !== 2}
                onPress={() => setJobs((prev) => prev.slice(1))}
              />
            )}
          </>
        ) : (
          <>
            <Text variant="h1">Suivi</Text>
            <Winter />
            <Text variant="h2">Aucun passage en cours</Text>
            <Text color={c.muted}>
              Dès qu’une équipe prend la route, suivez son trajet ici.
            </Text>
            <Button
              title="Déneiger maintenant"
              onPress={() => open('estimate')}
            />
          </>
        );
      case 'Historique':
        return <History visits={visits} />;
      case 'Profil':
        return (
          <>
            <Text variant="h1">Profil</Text>
            <View style={styles.line}>
              <Avatar name="Thomas Roy" />
              <Text variant="h2">Thomas Roy</Text>
            </View>
            <Card
              style={{ backgroundColor: c.cobalt }}
              onPress={() => open('invite')}
            >
              <Text color="white" variant="label">
                Crédits disponibles
              </Text>
              <Text color="white" variant="display">
                {credits} $
              </Text>
              <Text color="white">Parrainage →</Text>
            </Card>
            <Card>
              <ListRow
                title="Adresse principale"
                subtitle={address + ', Montréal'}
                onPress={() => open('address')}
              />
              <ListRow title="Paiement simulé" subtitle="Visa •••• 4242" />
              <ListRow
                title="Offrir un déneigement"
                onPress={() => open('gift')}
              />
            </Card>
            <Card>
              <Text variant="title">Notifications</Text>
              {['Arrivée de l’équipe', 'Fin du déneigement'].map((label, i) => (
                <ListRow
                  key={label}
                  title={label}
                  right={
                    <Switch
                      accessibilityLabel={label}
                      value={alerts[i]}
                      trackColor={{ true: c.cobalt }}
                      onValueChange={(value) =>
                        setAlerts((old) =>
                          old.map((v, index) => (i === index ? value : v)),
                        )
                      }
                    />
                  }
                />
              ))}
            </Card>
          </>
        );
    }
  }
  return (
    <Screen>
      {page && (
        <Pressable
          accessibilityRole="button"
          onPress={back}
          style={[styles.line, { paddingHorizontal: 20, minHeight: 48 }]}
        >
          <Icon name="back" size={20} />
          <Text variant="label" color={c.cobalt}>
            {page.name === 'confirmed' ? 'Accueil' : 'Retour'}
          </Text>
        </Pressable>
      )}
      <ScrollView
        key={page?.name || (!ready ? 'start' : tab)}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: page ? 8 : 22,
          paddingBottom: 32,
          gap: 18,
        }}
      >
        {content()}
      </ScrollView>
      {ready && !page && (
        <View style={styles.tabs}>
          {tabs.map((name) => {
            const selected = name === tab;
            const color = selected ? c.cobalt : c.muted;
            return (
              <Pressable
                key={name}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => go(name)}
                style={{
                  alignItems: 'center',
                  flex: 1,
                  gap: 4,
                  paddingVertical: 12,
                }}
              >
                <Icon name={name} color={color} />
                <Text variant="caption" color={color}>
                  {name}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  mark: {
    backgroundColor: c.cobalt,
    width: 38,
    height: 38,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: c.white,
    borderTopWidth: 1,
    borderColor: c.border,
  },
});
export default App;
