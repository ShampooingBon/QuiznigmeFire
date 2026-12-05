import type { Unit } from '../types';
import { ruleLesson as L } from '../builders';

export const enigmes = (): Unit[] => [{ id: 'u1', title: 'Apprendre à raisonner', lessons: [
  L('en', 'l1', 'Les suites logiques', [{ kind: 'rule', title: 'Trouver la règle d’une suite', text: 'Pour une suite de nombres, cherche ce qui change d’un nombre au suivant : on ajoute toujours le même nombre ? on double ? Quand tu as trouvé la règle, tu peux continuer la suite.', examples: ['2, 4, 6, 8 → on ajoute 2 → 10', '1, 2, 4, 8 → on double → 16'] }], {
    A: [['suite', 'logic', '2, 4, 6, 8, ?', '10', '12', '9'], ['suite', 'logic', '5, 10, 15, 20, ?', '25', '30', '24'], ['suite', 'logic', '1, 2, 4, 8, ?', '16', '12', '10'],
      ['regle', 'logic', 'Quelle est la règle de 3, 6, 9, 12 ?', 'on ajoute 3', 'on ajoute 2', 'on double'], ['suite', 'logic', '3, 6, 12, 24, ?', '48', '36', '30'], ['suite', 'Écris le nombre suivant : 10, 20, 30, ?', ['40']]],
    B: [['suite', 'logic', '4, 8, 12, 16, ?', '20', '24', '18'], ['suite', 'logic', '7, 14, 21, 28, ?', '35', '32', '36'], ['suite', 'logic', '2, 4, 8, 16, ?', '32', '24', '20'],
      ['regle', 'logic', 'Quelle est la règle de 10, 20, 30, 40 ?', 'on ajoute 10', 'on ajoute 5', 'on double'], ['suite', 'logic', '5, 10, 20, 40, ?', '80', '60', '50'], ['suite', 'Écris le nombre suivant : 100, 90, 80, ?', ['70']]] }),
  L('en', 'l2', 'Par élimination', [{ kind: 'rule', title: 'Éliminer pour trouver', text: 'Quand plusieurs réponses sont possibles, élimine celles qui sont impossibles d’après les indices. Ce qui reste est la solution !', examples: ['La clé n’est ni dans la boîte rouge ni dans la bleue → elle est dans la verte.'] }], {
    A: [['elim', 'logic', 'Trois boîtes : rouge, bleue, verte. La clé n’est ni dans la rouge ni dans la bleue. Où est la clé ?', 'dans la verte', 'dans la rouge', 'dans la bleue'],
      ['elim', 'logic', 'Paul, Lina et Max ont un animal : chat, chien, poisson. Paul n’a ni chat ni chien. Quel animal a Paul ?', 'le poisson', 'le chat', 'le chien'],
      ['elim', 'logic', 'Un nombre est pair, plus grand que 5, plus petit que 9 et n’est pas 6. Lequel ?', '8', '6', '7'],
      ['elim', 'logic', 'Trois portes : 1, 2, 3. Le trésor n’est ni derrière la 1 ni derrière la 3. Où est-il ?', 'derrière la 2', 'derrière la 1', 'derrière la 3'],
      ['elim', 'Je suis un nombre impair entre 10 et 14 et je ne suis pas 11. Qui suis-je ? (écris le nombre)', ['13']]],
    B: [['elim', 'logic', 'Trois tiroirs : bois, fer, verre. L’objet n’est ni dans le tiroir de bois ni dans celui de verre. Où est-il ?', 'dans le tiroir de fer', 'dans le tiroir de bois', 'dans le tiroir de verre'],
      ['elim', 'logic', 'Anna, Bob et Chloé portent un manteau : rouge, jaune, noir. Anna n’a ni rouge ni jaune. Quelle couleur porte Anna ?', 'noir', 'rouge', 'jaune'],
      ['elim', 'logic', 'Un nombre est impair, plus grand que 10, plus petit que 14 et n’est pas 11. Lequel ?', '13', '12', '11'],
      ['elim', 'logic', 'Trois maisons : A, B, C. Le chat n’est ni en A ni en B. Où est-il ?', 'en C', 'en A', 'en B'],
      ['elim', 'Je suis un nombre pair entre 7 et 11 et je ne suis pas 8. Qui suis-je ? (écris le nombre)', ['10']]] }),
  L('en', 'l3', 'Ordre et comparaison', [{ kind: 'rule', title: 'Ranger dans l’ordre', text: 'Pour comparer, note chaque indice sous forme de chaîne : « Tom > Léa » et « Léa > Sam » donnent « Tom > Léa > Sam ». Pour les jours, repars de ce que tu sais : hier, aujourd’hui, demain.', examples: ['Tom > Léa > Sam : Tom est le plus grand, Sam le plus petit.'] }], {
    A: [['ordre', 'logic', 'Tom est plus grand que Léa. Léa est plus grande que Sam. Qui est le plus grand ?', 'Tom', 'Léa', 'Sam'],
      ['ordre', 'logic', 'Tom est plus grand que Léa. Léa est plus grande que Sam. Qui est le plus petit ?', 'Sam', 'Léa', 'Tom'],
      ['jours', 'logic', 'Quel jour vient juste après mercredi ?', 'jeudi', 'mardi', 'vendredi'],
      ['jours', 'logic', 'Si hier c’était dimanche, quel jour sommes-nous aujourd’hui ?', 'lundi', 'samedi', 'mardi'],
      ['jours', 'Si demain c’est vendredi, quel jour sommes-nous aujourd’hui ?', ['jeudi']]],
    B: [['ordre', 'logic', 'Rose est plus rapide que Lou. Lou est plus rapide que Zoé. Qui est la plus rapide ?', 'Rose', 'Lou', 'Zoé'],
      ['ordre', 'logic', 'Rose est plus rapide que Lou. Lou est plus rapide que Zoé. Qui est la plus lente ?', 'Zoé', 'Lou', 'Rose'],
      ['jours', 'logic', 'Quel jour vient juste avant samedi ?', 'vendredi', 'dimanche', 'jeudi'],
      ['jours', 'logic', 'Si hier c’était mardi, quel jour sommes-nous aujourd’hui ?', 'mercredi', 'lundi', 'jeudi'],
      ['jours', 'Si demain c’est dimanche, quel jour sommes-nous aujourd’hui ?', ['samedi']]] }),
] }];
