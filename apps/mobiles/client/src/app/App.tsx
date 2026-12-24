import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BackHandler, Platform, View } from 'react-native';
import {
  Button,
  Group,
  ListRow,
  Screen,
  Text,
  TextField,
  Tile,
} from '../components';
import { Navigator, Page as PageView } from '../components/Navigator';
import { TabBar, type Tab } from '../components/TabBar';
import { setTheme } from '../design/appearance';
import { colors as c } from '../design/theme';
import { ArticlePage, BlogList } from './Blog';
import { Contracts } from './Contracts';
import { Instant } from './Instant';
import { Memberships } from './Memberships';
import { Offers } from './Offers';
import { Order, OrderStep } from './Order';
import { PaymentSettings } from './Payment';
import { AppearanceSettings, PersonalDetails, Profile } from './Profile';
import { Start } from './Start';
import { Tracking, previous } from './Tracking';
import { SignIn, Welcome } from './Welcome';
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
import { usable, type Method } from '../lib/payment';
import { locate, useGoogle, withTrip } from '../lib/google';
import { areaOf, sectorOf } from '../lib/place';
import { readDemo, writeDemo } from '../lib/storage';
export type Flow =
  | OrderStep
  | 'estimate'
  | 'tracking'
  | 'blog'
  | 'article'
  | 'address'
  | 'gift'
  | 'invite'
  | 'campaign'
  | 'notifications'
  | 'personal'
  | 'payment'
  | 'appearance'
  | 'signin'
  | 'memberships';
// `company` holds the page's subject: a company name, or an article id.
type PageOf = { name: Flow; company?: string; plan?: string };
type Page = PageOf & { id: string };
const INTRO = 'intro';
let opened = 0;
// Each opened page gets its own id, so the navigator can tell them apart.
function pageOf(page: PageOf): Page {
  return { ...page, id: 'page-' + ++opened };
}
const titles: Record<Flow, string> = {
  address: 'Adresse de service',
  gift: 'Offrir un déneigement',
  invite: 'Parrainage',
  campaign: 'Concours',
  notifications: 'Notifications',
  personal: 'Renseignements personnels',
  payment: 'Mode de paiement',
  appearance: 'Apparence',
  signin: 'Se connecter',
  memberships: 'Cartes avantages',
  estimate: 'Déneigement instantané',
  tracking: 'Suivi',
  blog: 'Blog Pelleto',
  article: '',
  partners: 'Entreprises partenaires',
  detail: 'Entreprise',
  contract: 'Contrat de saison',
  pay: 'Paiement',
};

// Plain form, used when Google Maps is not available.
function Address({
  address,
  save,
}: {
  address: string;
  save: (value: string) => void;
}) {
  const [value, setValue] = useState(address);
  const valid = /^\d+[a-z]?\s+.{3,}$/i.test(value.trim());
  return (
    <>
      <View style={{ gap: 4 }}>
        <Text variant="h1">Où faut-il déneiger?</Text>
        <Text color={c.muted}>
          On cherche les équipes disponibles près de chez toi à Montréal.
        </Text>
      </View>
      <Group
        footer={
          valid
            ? 'Secteur détecté : ' + sectorOf(value)
            : 'Indique le numéro et la rue.'
        }
      >
        <TextField
          label="Adresse"
          autoComplete="street-address"
          value={value}
          onChangeText={setValue}
          placeholder="142 Rue Saint-Denis"
          returnKeyType="done"
        />
      </Group>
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
  const { address, place, ready, credits, job, visits, alerts } = account;
  const google = useGoogle();
  const sector = sectorOf(address, place);
  const area = areaOf(address, place);
  const [now, setNow] = useState(Date.now);
  const [tab, setTab] = useState<Tab>('Accueil');
  const [stack, setStack] = useState<Page[]>([]);
  const [toast, show] = useState('');
  const [intro, setIntro] = useState<'welcome' | 'signin' | 'address'>(
    'welcome',
  );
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
    // Signing out keeps the data, only a reset clears it.
    writeDemo(account === initial ? null : account);
  }, [account]);
  useLayoutEffect(() => setTheme(account.theme), [account.theme]);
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
    if (completed && alerts[1]) show('Passage terminé, reçu disponible');
    else if (live?.stage === 1 && alerts[0]) {
      show('Ton équipe est sur place');
      patch({ unread: true });
    }
  }, [live?.stage, completed, alerts]);
  // Accounts saved before Google Maps only have the text of their address.
  useEffect(() => {
    if (google !== 'ready' || !ready || place) return;
    let current = true;
    locate(address + ', Montréal, QC')
      .then((found) => found && withTrip(found))
      .then((found) => {
        if (current && found) patch({ place: found });
      })
      .catch(() => {
        /* The drawn map stays. */
      });
    return () => {
      current = false;
    };
  }, [google, ready, place, address]);
  function go(name: Tab) {
    setStack([]);
    setTab(name);
  }
  function follow() {
    setStack([pageOf({ name: 'tracking' })]);
  }
  function toggleSaved(id: string) {
    patch({
      saved: account.saved.includes(id)
        ? account.saved.filter((item) => item !== id)
        : [...account.saved, id],
    });
  }
  function open(name: Flow, company?: string, plan?: string) {
    if (name === 'detail') patch({ selected: company });
    if (live && (name === 'estimate' || name === 'contract')) {
      follow();
      show('Un passage est déjà en cours');
      return;
    }
    setStack((prev) => [...prev, pageOf({ name, company, plan })]);
  }
  function back() {
    if (ready) setStack((prev) => prev.slice(0, -1));
    else setIntro('welcome');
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

  function confirm(
    company: string,
    total: number,
    applied: number,
    method: Method,
    plan?: string,
    service?: string,
  ) {
    const start = Date.now();
    const next: Job = {
      address,
      city: place?.city,
      place,
      sector,
      company: company || 'Déneigement Boréal',
      price: Math.round((total + applied) * 100) / 100,
      credit: applied,
      plan,
      service,
      method,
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
    follow();
    show('Paiement simulé confirmé');
  }
  function content(page: Page) {
    switch (page.name) {
      case 'estimate':
        // Has its own layout, see screen().
        return null;
      case 'signin':
        return (
          <SignIn
            email={account.email}
            enter={(email) => {
              patch({ email, ready: true });
              go('Accueil');
            }}
          />
        );
      case 'address':
        return (
          <Address
            address={address}
            save={(value) => {
              patch({ address: value, place: undefined, ready: true });
              show('Adresse enregistrée');
              back();
            }}
          />
        );
      case 'tracking':
        return job ? (
          <Tracking
            record={recordReferral}
            key={job.id}
            job={job}
            now={now}
            receipt={completed}
            again={() => open('estimate')}
          />
        ) : null;
      case 'blog':
        return (
          <BlogList
            saved={account.saved}
            toggle={toggleSaved}
            read={(id) => open('article', id)}
          />
        );
      case 'article':
        return <ArticlePage id={page.company} />;
      case 'invite':
        return (
          <Invite
            credits={credits}
            count={account.referrals}
            record={recordReferral}
          />
        );
      case 'gift':
        return <Gift method={account.method} done={() => go('Accueil')} />;
      case 'campaign':
        return CAMPAIGN_ENABLED ? <Campaign /> : null;
      case 'notifications':
        return (
          <Group>
            {job && (
              <ListRow
                left={<Tile icon="plow" color={c.primary} />}
                title={live?.live || 'Passage terminé'}
                subtitle={`${job.address}\n${job.company}`}
                onPress={follow}
              />
            )}
            <ListRow
              left={<Tile icon="people" color="#34A853" />}
              title="Invite un voisin"
              subtitle="Gagne 10 $ de crédit après son premier paiement."
              onPress={() => open('invite')}
            />
          </Group>
        );
      case 'personal':
        return (
          <PersonalDetails
            account={account}
            save={(changes) => {
              patch(changes);
              show('Renseignements enregistrés');
              back();
            }}
          />
        );
      case 'payment':
        return (
          <PaymentSettings
            method={usable(account.method)}
            save={(method) => patch({ method })}
          />
        );
      case 'memberships':
        return (
          <Memberships
            cards={account.cards}
            save={(cards) => patch({ cards })}
          />
        );
      case 'appearance':
        return (
          <AppearanceSettings
            theme={account.theme}
            save={(theme) => patch({ theme })}
          />
        );
      default:
        return (
          <Order
            step={page.name}
            plan={page.plan}
            address={address}
            sector={sector}
            area={area}
            company={page.company || ''}
            credits={credits}
            next={open}
            method={account.method}
            confirm={(...details) => confirm(page.company || '', ...details)}
            edit={() => open('address')}
          />
        );
    }
  }
  function tabContent() {
    switch (tab) {
      case 'Accueil':
        return (
          <Home
            account={account}
            sector={sector}
            live={live?.live}
            open={open}
            follow={follow}
            notify={() => {
              patch({ unread: false });
              open('notifications');
            }}
            contracts={() => go('Contrats')}
            offers={() => go('Offres')}
            toggleSaved={toggleSaved}
          />
        );
      case 'Contrats':
        return (
          <Contracts
            contract={account.contract}
            live={live?.live}
            visits={visits}
            open={open}
            follow={follow}
            record={recordReferral}
          />
        );
      case 'Offres':
        return <Offers sector={sector} open={open} />;
      case 'Profil':
        return (
          <Profile
            account={account}
            passages={visits.length + previous.length}
            open={open}
            history={() => go('Contrats')}
            patch={patch}
            reset={() => {
              setAccount(initial);
              setIntro('welcome');
              go('Accueil');
              show('Démo réinitialisée');
            }}
            signOut={() => {
              patch({ ready: false });
              setIntro('welcome');
              go('Accueil');
            }}
          />
        );
    }
  }
  function screen(current: Page) {
    const title = titles[current.name];
    if (current.name === 'estimate')
      return (
        <Instant
          address={address}
          place={place}
          area={area}
          sector={sector}
          credits={credits}
          method={account.method}
          cards={account.cards}
          back={back}
          edit={() => open('address')}
          season={() => open('partners')}
          confirm={(total, applied, method, service) =>
            confirm('', total, applied, method, undefined, service)
          }
        />
      );
    if (current.name === 'address' && google !== 'failed')
      return google === 'ready' ? (
        <Start
          place={current.id === INTRO ? undefined : place}
          back={back}
          save={(next) => {
            patch({ address: next.street, place: next, ready: true });
            show('Adresse enregistrée');
            back();
          }}
        />
      ) : null;
    return (
      <PageView title={title} back={back}>
        <Fade
          key={current.name === 'tracking' && completed ? 'receipt' : 'page'}
        >
          {content(current)}
        </Fade>
      </PageView>
    );
  }

  // Before the account is ready, the welcome photo is the first page.
  const pages: Page[] = ready
    ? stack
    : intro === 'welcome'
      ? []
      : [{ id: INTRO, name: intro }];
  return (
    <Screen>
      <Navigator
        stack={pages}
        render={screen}
        back={back}
        root={
          ready ? (
            <>
              <PageView
                key={tab}
                large
                heading={tab !== 'Accueil'}
                title={tab === 'Accueil' ? 'Pelleto' : tab}
                bottom={110}
              >
                <Fade>{tabContent()}</Fade>
              </PageView>
              <TabBar
                current={tab}
                go={go}
                name={account.name}
                badges={{ Contrats: live ? 1 : 0 }}
              />
            </>
          ) : (
            <Welcome
              start={() => setIntro('address')}
              signIn={() => setIntro('signin')}
            />
          )
        }
      />
      {toast ? <Toast key={toast} message={toast} /> : null}
    </Screen>
  );
}
export default App;
