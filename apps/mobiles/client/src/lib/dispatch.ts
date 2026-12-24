import type { Theme } from '../design/appearance';
import type { Cards } from './memberships';
import type { Place } from './place';
import { wallet, type Method } from './payment';

export const drivers = [
  { name: 'Marc Lavoie', truck: 'Ford F-350', rating: '4,96' },
  { name: 'Sarah Nguyen', truck: 'RAM 2500', rating: '4,92' },
  { name: 'Hugo Gagné', truck: 'GMC Sierra 3500 HD', rating: '4,98' },
];
export type Visit = {
  id: string;
  address: string;
  city?: string;
  company: string;
  price: number;
  credit: number;
  plan?: string;
  service?: string;
  // Missing on visits saved before payment methods existed.
  method?: Method;
  stamp: string;
};
export type Job = Omit<Visit, 'stamp'> & {
  start: number;
  driver: number;
  sector: string;
  place?: Place;
};
export type Account = {
  name: string;
  email: string;
  phone: string;
  method: Method;
  address: string;
  // Missing until the address is found on Google Maps.
  place?: Place;
  ready: boolean;
  credits: number;
  alerts: boolean[];
  unread: boolean;
  job?: Job;
  visits: Visit[];
  contract?: Job;
  selected?: string;
  referrals: number;
  theme: Theme;
  cards: Cards;
  // Ids of bookmarked blog articles.
  saved: string[];
};
export const initial: Account = {
  name: 'Thomas Roy',
  email: 'thomas.roy@exemple.ca',
  phone: '514 555-0142',
  method: wallet(),
  address: '142 Rue Saint-Denis',
  ready: false,
  credits: 25,
  alerts: [true, true],
  unread: true,
  visits: [],
  referrals: 0,
  theme: 'system',
  cards: {},
  saved: [],
};
export const stages = [
  'En route',
  'Sur place',
  'Déneigement en cours',
  'Terminé',
];
const boundaries = [4000, 8000, 32000, 37000, 46000];
export function dispatch(job: Job, now: number) {
  const elapsed = Math.max(0, now - job.start);
  const index = boundaries.filter((t) => elapsed >= t).length;
  const stage = index - 2;
  const progress = Math.max(
    0,
    Math.min(1, (elapsed - boundaries[1]) / (boundaries[2] - boundaries[1])),
  );
  const eta = Math.min(
    12,
    Math.max(0, Math.ceil((boundaries[2] - elapsed) / 2000)),
  );
  const label =
    stage === -2
      ? 'Recherche en cours'
      : stage === -1
        ? 'Équipe trouvée'
        : stages[stage];
  return {
    stage,
    progress,
    eta,
    label,
    live:
      stage < 0 ? label : stage === 0 ? 'Arrivée dans ' + eta + ' min' : label,
  };
}
export function settle(state: Account, now: number): Account {
  const job = state.job;
  if (!job || dispatch(job, now).stage !== 3 || state.visits[0]?.id === job.id)
    return state;
  const end = new Date(job.start + boundaries[4]);
  const stamp =
    end.toLocaleDateString('fr-CA', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }) +
    ', ' +
    end.getHours() +
    ' h ' +
    String(end.getMinutes()).padStart(2, '0');
  return {
    ...state,
    unread: state.unread || state.alerts[1],
    visits: [{ ...job, stamp }, ...state.visits],
  };
}
