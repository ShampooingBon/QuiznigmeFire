import type { Unit } from '../types';
import { ruleLesson as L } from '../builders';

export const sport = (): Unit[] => [{ id: 'u1', title: 'Règles et connaissances', lessons: [
  L('sp', 'l1', 'Le football', [{ kind: 'rule', title: 'Le football', text: 'Deux équipes de 11 joueurs s’affrontent pendant 90 minutes (2 mi-temps de 45 minutes). Seul le gardien peut toucher le ballon avec les mains, dans sa surface. Un carton jaune est un avertissement, un carton rouge est une exclusion. Un penalty est tiré depuis le point de réparation.', examples: ['11 joueurs × 2 équipes', '2 mi-temps de 45 minutes'] }], {
    A: [['joueurs', 'recall', 'Combien de joueurs par équipe sur le terrain ?', '11', '9', '15'], ['duree', 'recall', 'Combien de temps dure un match (sans prolongation) ?', '90 minutes', '60 minutes', '120 minutes'],
      ['gardien', 'recall', 'Qui peut toucher le ballon avec les mains dans sa surface ?', 'le gardien', 'l’attaquant', 'l’arbitre'], ['cartons', 'recall', 'Que signifie un carton rouge ?', 'une exclusion', 'un avertissement', 'un but'],
      ['duree', 'Écris le nombre de mi-temps d’un match de football.', ['2', 'deux']]],
    B: [['duree', 'recall', 'Combien de minutes dure une mi-temps ?', '45', '30', '60'], ['cartons', 'recall', 'Quel carton est un simple avertissement ?', 'le carton jaune', 'le carton rouge', 'le carton vert'],
      ['penalty', 'recall', 'Comment s’appelle le tir depuis le point de réparation ?', 'un penalty', 'un corner', 'un hors-jeu'], ['gardien', 'recall', 'Quel joueur a le droit d’utiliser ses mains ?', 'le gardien de but', 'le défenseur', 'le milieu'],
      ['joueurs', 'Écris le nombre de joueurs d’une équipe sur le terrain, gardien compris.', ['11', 'onze']]] }),
  L('sp', 'l2', 'Les Jeux olympiques', [{ kind: 'rule', title: 'Les Jeux olympiques', text: 'Les Jeux d’été ont lieu tous les 4 ans. Les cinq anneaux symbolisent les cinq continents. Les Jeux antiques naissent en Grèce, à Olympie ; les premiers Jeux modernes ont lieu à Athènes en 1896. Paris a accueilli les Jeux en 1900, 1924 et 2024.', examples: ['5 anneaux = 5 continents', 'Athènes 1896 → premiers Jeux modernes'] }], {
    A: [['frequence', 'recall', 'Tous les combien d’années ont lieu les Jeux d’été ?', 'tous les 4 ans', 'tous les 2 ans', 'tous les 10 ans'], ['anneaux', 'recall', 'Que symbolisent les cinq anneaux olympiques ?', 'les cinq continents', 'les cinq sports', 'les cinq océans'],
      ['paris', 'recall', 'Quelle ville a organisé les Jeux d’été de 2024 ?', 'Paris', 'Londres', 'Tokyo'], ['origine', 'recall', 'Dans quel pays sont nés les Jeux olympiques antiques ?', 'la Grèce', 'l’Italie', 'l’Égypte'],
      ['anneaux', 'Écris le nombre d’anneaux du drapeau olympique.', ['5', 'cinq']]],
    B: [['origine', 'recall', 'Où ont eu lieu les premiers Jeux modernes (1896) ?', 'à Athènes', 'à Paris', 'à Rome'], ['medailles', 'recall', 'Quelle médaille reçoit le premier ?', 'la médaille d’or', 'la médaille d’argent', 'la médaille de bronze'],
      ['paris', 'recall', 'Quelle ville a accueilli les Jeux en 1924 et en 2024 ?', 'Paris', 'Berlin', 'Moscou'], ['anneaux', 'recall', 'Combien d’anneaux compte le symbole olympique ?', '5', '4', '6'],
      ['frequence', 'Écris le nombre d’années entre deux Jeux d’été.', ['4', 'quatre']]] }),
  L('sp', 'l3', 'D’autres sports', [{ kind: 'rule', title: 'D’autres sports', text: 'Au basket, 5 joueurs par équipe jouent sur le terrain et un tir de loin vaut 3 points. Au rugby à XV, une équipe compte 15 joueurs et un essai rapporte 5 points. Au tennis, les points se comptent 15, 30, 40. Le marathon mesure 42,195 km.', examples: ['basket : 5 joueurs', 'rugby à XV : 15 joueurs', 'marathon : 42,195 km'] }], {
    A: [['basket', 'recall', 'Combien de joueurs par équipe sur le terrain au basket ?', '5', '7', '11'], ['rugby', 'recall', 'Comment s’appelle le point marqué en posant le ballon dans l’en-but au rugby ?', 'un essai', 'un panier', 'un set'],
      ['athle', 'recall', 'Quelle est la distance d’un marathon ?', '42,195 km', '21 km', '10 km'], ['tennis', 'recall', 'Au tennis, quel score vient après 30 ?', '40', '45', '35'],
      ['rugby', 'Écris le nombre de joueurs d’une équipe de rugby à XV.', ['15', 'quinze']]],
    B: [['basket', 'recall', 'Combien de points vaut un tir de loin (derrière la ligne) au basket ?', '3', '2', '5'], ['tennis', 'recall', 'Au tennis, quel score vient après 15 ?', '30', '25', '40'],
      ['rugby', 'recall', 'Combien de points rapporte un essai au rugby ?', '5', '3', '1'], ['athle', 'recall', 'Quelle course d’athlétisme mesure 42,195 km ?', 'le marathon', 'le 100 mètres', 'le saut en longueur'],
      ['basket', 'Écris le nombre de joueurs d’une équipe de basket sur le terrain.', ['5', 'cinq']]] }),
] }];
