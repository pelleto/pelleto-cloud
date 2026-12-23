import { useEffect, useRef, useState } from 'react';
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
import { Tracking, History } from './Tracking';
import { Gift, Invite, Campaign, CAMPAIGN_ENABLED } from './Invite';

import { Home } from './Home';
import { Fade, Toast } from '../components/Feedback';
import {
  Account,
  Job,
  dispatch,
  settle,
  initial,
  drivers,
} from '../lib/dispatch';
import { readDemo, writeDemo } from '../lib/storage';
const tabs = ['Accueil', 'Suivi', 'Historique', 'Profil'] as const;
type Tab = (typeof tabs)[number];
export type Flow =
  | OrderStep
  | 'address'
  | 'gift'
  | 'invite'
  | 'campaign'
  | 'notifications'
  | 'reset';
type Page = { name: Flow; company?: string; plan?: string; draft?: string };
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

export function App() {
  const [account, setAccount] = useState(() =>
    settle(readDemo(initial), Date.now()),
  );
  const { address, ready, credits, job, visits, alerts } = account;
  const [now, setNow] = useState(Date.now);
  const [tab, setTab] = useState<Tab>('Accueil');
  const [stack, setStack] = useState<Page[]>([]);
  const [toast, show] = useState('');
  const page = stack[stack.length - 1];
  const completed = job && visits[0]?.id === job.id ? visits[0] : undefined;
  const live = job && !completed ? dispatch(job, now) : undefined;
  const lastStage = useRef(completed ? 3 : live?.stage);
  function recordReferral() {
    setAccount((old) => ({ ...old, referrals: old.referrals + 1 }));
  }
  function patch(changes: Partial<Account>) {
    setAccount((old) => ({ ...old, ...changes }));
  }
  useEffect(() => {
    writeDemo(account.ready ? account : null);
  }, [account]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => show(''), 2300);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (!job || completed) return;
    function tick() {
      const time = Date.now();
      setNow(time);
      setAccount((old) => settle(old, time));
    }
    tick();
    const t = setInterval(tick, 500);
    return () => clearInterval(t);
  }, [job, completed]);
  useEffect(() => {
    const stage = completed ? 3 : live?.stage;
    if (stage === lastStage.current) return;
    lastStage.current = stage;
    if (completed && alerts[1]) show('Passage terminé · Reçu disponible');
    else if (live?.stage === 1 && alerts[0]) {
      show('Ton équipe est sur place');
      patch({ unread: true });
    }
  }, [live?.stage, completed, alerts]);
  function go(name: Tab) {
    setStack([]);
    setTab(name);
  }
  function open(name: Flow, company?: string, plan?: string) {
    if (name === 'detail') patch({ selected: company });
    if (live && (name === 'estimate' || name === 'contract')) {
      go('Suivi');
      show('Un passage est déjà en cours');
      return;
    }
    setStack((prev) => [...prev, { name, company, plan }]);
  }
  function back() {
    setStack((prev) => prev.slice(0, -1));
  }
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

  function confirm(total: number, applied: number, plan?: string) {
    const start = Date.now();
    const next: Job = {
      address,
      sector: sectorOf(address),
      company: page.company || 'Déneigement Boréal',
      price: Math.round((total + applied) * 100) / 100,
      credit: applied,
      plan,
      start,
      id: 'PL-' + start.toString(36).toUpperCase(),
      driver: visits.length % drivers.length,
    };
    setNow(start);
    patch({
      job: next,
      credits: credits - applied,
      contract: plan ? next : account.contract,
    });
    go('Suivi');
    show('Paiement simulé confirmé');
  }
  function advance() {
    if (!job || !live) return;
    const time = Date.now();
    setAccount((old) =>
      settle({ ...old, job: { ...job, start: time - live.nextElapsed } }, time),
    );
    setNow(time);
  }
  function content() {
    if (!ready || page?.name === 'address')
      return (
        <Address
          address={page?.draft ?? address}
          first={!ready}
          save={(value) => {
            patch({ address: value, ready: true });
            show('Adresse enregistrée');
            back();
          }}
        />
      );
    if (page) {
      switch (page.name) {
        case 'invite':
          return (
            <Invite
              credits={credits}
              count={account.referrals}
              record={recordReferral}
            />
          );
        case 'gift':
          return <Gift done={() => go('Accueil')} />;
        case 'campaign':
          return CAMPAIGN_ENABLED ? <Campaign /> : null;
        case 'notifications':
          return (
            <>
              <Text variant="h1">Notifications</Text>
              {job && (
                <Card onPress={() => go('Suivi')}>
                  <Badge label={live?.live || 'Terminé'} />
                  <Text variant="title">{job.address}</Text>
                  <Text>{job.company} · Voir le suivi →</Text>
                </Card>
              )}
              <Card onPress={() => open('invite')}>
                <Text variant="title">Invite un voisin</Text>
                <Text>Gagne 10 $ de crédit après son premier paiement.</Text>
              </Card>
            </>
          );
        case 'reset':
          return (
            <>
              <Text variant="h1">Réinitialiser la démo?</Text>
              <Text>
                Ton adresse, tes contrats et tes passages seront effacés. Les
                exemples et le crédit de départ seront rétablis.
              </Text>
              <Button
                title="Réinitialiser"
                onPress={() => {
                  setAccount(initial);
                  go('Accueil');
                  show('Démo réinitialisée');
                }}
              />
              <Button variant="ghost" title="Annuler" onPress={back} />
            </>
          );
        default:
          return (
            <Order
              key={page.name}
              step={page.name}
              plan={page.plan}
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
            editAddress={(draft) => setStack([{ name: 'address', draft }])}
            address={address}
            sector={sectorOf(address)}
            open={open}
            follow={() => go('Suivi')}
            live={live?.live}
            unread={account.unread}
            notify={() => {
              patch({ unread: false });
              open('notifications');
            }}
          />
        );
      case 'Suivi':
        return job ? (
          <Tracking
            record={recordReferral}
            key={job.id}
            job={job}
            now={now}
            onAdvance={advance}
            receipt={completed}
            again={() => open('estimate')}
          />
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
        return <History record={recordReferral} visits={visits} />;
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
                      hitSlop={10}
                      accessibilityLabel={label}
                      value={alerts[i]}
                      trackColor={{ true: c.cobalt }}
                      onValueChange={(value) =>
                        patch({
                          alerts: alerts.map((v, index) =>
                            i === index ? value : v,
                          ),
                        })
                      }
                    />
                  }
                />
              ))}
            </Card>
            {account.selected && (
              <Card>
                <ListRow
                  title="Dernière entreprise consultée"
                  subtitle={account.selected}
                  onPress={() => open('detail', account.selected)}
                />
              </Card>
            )}
            {account.contract && (
              <Card>
                <Badge label={'Contrat · ' + account.contract.plan} />
                <Text variant="title">{account.contract.company}</Text>
                <Text>{account.contract.address}</Text>
                <Text variant="caption">
                  {account.contract.id} · Jusqu’au 15 avril 2027
                </Text>
              </Card>
            )}
            <Button
              variant="ghost"
              title="Réinitialiser la démo"
              onPress={() => open('reset')}
            />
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
            Retour
          </Text>
        </Pressable>
      )}
      <ScrollView
        key={
          page?.name ||
          (!ready ? 'start' : tab === 'Suivi' && completed ? 'receipt' : tab)
        }
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: page ? 8 : 22,
          paddingBottom: 32,
          gap: 18,
        }}
      >
        <Fade>{content()}</Fade>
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
      {toast ? <Toast message={toast} /> : null}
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
