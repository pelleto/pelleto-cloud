import type { ImageSourcePropType } from 'react-native';
import garage from '../assets/garage.jpg';
import house from '../assets/house.jpg';
import truck from '../assets/truck.jpg';

export type Article = {
  id: string;
  title: string;
  date: string;
  minutes: number;
  image: ImageSourcePropType;
  body: string[];
};

export const articles: Article[] = [
  {
    id: 'hiver-sans-stress',
    title: 'Conseils pour un hiver sans stress',
    date: '12 déc. 2026',
    minutes: 2,
    image: house,
    body: [
      'Le plus dur dans une tempête, c’est rarement la neige. C’est de découvrir à 6 h 30 que la voiture est prise et que la pelle est au fond du cabanon.',
      'Garde une pelle, un balai à neige et un sac d’abrasif près de la porte. Tu en auras besoin même si une équipe passe chez toi.',
      'Déneige en deux fois quand il en tombe beaucoup. Dix centimètres légers se poussent, vingt-cinq centimètres tassés se soulèvent.',
      'Dégage aussi la sortie de secours, l’entrée d’air du chauffage et la borne-fontaine si elle est devant chez toi.',
    ],
  },
  {
    id: 'choisir-son-sel',
    title: 'Quel sel choisir selon le froid',
    date: '8 déc. 2026',
    minutes: 2,
    image: garage,
    body: [
      'Le sel de déglaçage ordinaire, le chlorure de sodium, travaille bien autour de zéro. Sous environ -10 °C, il devient lent et on finit par en mettre trop.',
      'Pour les grands froids, le chlorure de calcium reste efficace bien plus bas. Il coûte plus cher, alors garde-le pour les marches et la pente du garage.',
      'Quand il fait vraiment froid, le sable ou le gravier fin ne fait rien fondre, mais il empêche de glisser. C’est aussi plus doux pour le gazon et les pattes du chien.',
      'Gratte d’abord, épands ensuite. Une petite poignée par mètre carré suffit.',
    ],
  },
  {
    id: 'avant-la-tempete',
    title: 'Préparer son entrée avant la tempête',
    date: '1 déc. 2026',
    minutes: 1,
    image: truck,
    body: [
      'Plante des balises de chaque côté de l’entrée. L’opérateur voit où s’arrête l’asphalte, et ta plate-bande passe l’hiver.',
      'Rentre les bacs, les rallonges et les décorations basses. Sous la neige, personne ne les voit.',
      'Stationne la voiture au fond de l’entrée, ou dans la rue si c’est permis, pour que l’équipe puisse tout dégager d’un seul passage.',
    ],
  },
];
