// Examples only: Pelleto has no agreement with these programs yet, so nothing is
// checked with them, their logos are not used and the perks are made up.
export const programs = {
  scene: {
    name: 'Scène+',
    initials: 'S+',
    color: '#3A3A3C',
    perk: '1 point par dollar sur chaque déneigement',
  },
  caa: {
    name: 'CAA-Québec',
    initials: 'CAA',
    color: '#3A3A3C',
    perk: '5 % de rabais sur chaque déneigement ponctuel',
  },
} as const;
export type Program = keyof typeof programs;
// Last four digits of each linked card. The full number is never kept.
export type Cards = Partial<Record<Program, string>>;

const CAA_DISCOUNT = 0.05;

export function memberPrice(price: number, cards: Cards) {
  return cards.caa ? Math.round(price * (1 - CAA_DISCOUNT) * 100) / 100 : price;
}

// What the linked cards bring to an order, in one line.
export function perksOf(total: number, cards: Cards) {
  const perks = [
    cards.caa && 'rabais CAA-Québec de 5 % inclus',
    cards.scene && `${Math.floor(total)} points Scène+`,
  ].filter(Boolean);
  return perks.length ? `Exemple : ${perks.join(', ')}` : undefined;
}
