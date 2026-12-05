import type { Unit } from '../types';
import { ruleLesson as L } from '../builders';

export const histoire = (): Unit[] => [{ id: 'u1', title: 'De l’Antiquité au Moyen Âge', lessons: [
  L('hi', 'l1', 'La Grèce antique', [{ kind: 'rule', title: 'La Grèce antique', text: 'La Grèce antique est formée de cités indépendantes, les cités-États, dont Athènes et Sparte. Athènes invente la démocratie : les citoyens votent les lois. Sur la colline de l’Acropole se dresse le Parthénon, temple de la déesse Athéna. Les Jeux olympiques naissent à Olympie en 776 avant J.-C.', examples: ['Athènes → démocratie', 'Sparte → cité de guerriers'] }], {
    A: [['athena', 'recall', 'Quelle déesse est honorée au Parthénon ?', 'Athéna', 'Héra', 'Aphrodite'], ['cite', 'recall', 'Comment appelle-t-on les villes indépendantes de la Grèce antique ?', 'des cités-États', 'des empires', 'des royaumes'],
      ['sparte', 'recall', 'Quelle cité grecque est célèbre pour ses guerriers ?', 'Sparte', 'Athènes', 'Olympie'], ['athenes', 'recall', 'Quelle cité grecque a inventé la démocratie ?', 'Athènes', 'Sparte', 'Corinthe'],
      ['athenes', 'Écris le nom de la ville grecque où se trouve l’Acropole.', ['athenes', 'athènes']]],
    B: [['athena', 'recall', 'Sur quelle colline se dresse le Parthénon ?', 'l’Acropole', 'l’Olympe', 'le Vésuve'], ['cite', 'recall', 'Dans quel pays se trouvent Athènes et Sparte ?', 'la Grèce', 'l’Italie', 'l’Égypte'],
      ['sparte', 'recall', 'Dans quelle cité les enfants étaient-ils entraînés à devenir soldats ?', 'Sparte', 'Athènes', 'Troie'], ['athenes', 'recall', 'Dans quelle cité les citoyens votaient-ils les lois ?', 'Athènes', 'Sparte', 'Memphis'],
      ['athenes', 'Écris le nom de la cité grecque qui a inventé la démocratie.', ['athenes', 'athènes']]] }),
  L('hi', 'l2', 'Rome antique', [{ kind: 'rule', title: 'Rome antique', text: 'Selon la légende, Rome est fondée en 753 avant J.-C. par Romulus. Rome est d’abord une république, puis un empire avec Auguste, premier empereur (27 avant J.-C.). Jules César conquiert la Gaule. Les Romains parlent latin et construisent routes, aqueducs et amphithéâtres comme le Colisée.', examples: ['Auguste → premier empereur', 'Colisée → combats de gladiateurs'] }], {
    A: [['fondation', 'recall', 'Selon la légende, qui a fondé Rome ?', 'Romulus', 'César', 'Auguste'], ['colisee', 'recall', 'Quel monument romain accueillait les combats de gladiateurs ?', 'le Colisée', 'le Parthénon', 'les Arènes d’Athènes'],
      ['langue', 'recall', 'Quelle langue parlaient les Romains ?', 'le latin', 'le grec', 'le français'], ['empire', 'recall', 'Qui fut le premier empereur romain ?', 'Auguste', 'Romulus', 'Charlemagne'],
      ['cesar', 'Écris le nom du général romain qui a conquis la Gaule.', ['cesar', 'jules cesar']]],
    B: [['capitale', 'recall', 'Quelle ville était la capitale de l’Empire romain ?', 'Rome', 'Athènes', 'Paris'], ['cesar', 'recall', 'Quel général romain a conquis la Gaule ?', 'Jules César', 'Auguste', 'Romulus'],
      ['vie', 'recall', 'Quel vêtement portaient les citoyens romains ?', 'la toge', 'le kimono', 'la cape de chevalier'], ['aqueduc', 'recall', 'Quelle construction romaine amenait l’eau dans les villes ?', 'l’aqueduc', 'le phare', 'le beffroi'],
      ['empire', 'Écris le nom du premier empereur romain.', ['auguste']]] }),
  L('hi', 'l3', 'Le Moyen Âge', [{ kind: 'rule', title: 'Le Moyen Âge', text: 'Le Moyen Âge commence en 476, avec la chute de l’Empire romain d’Occident. Les seigneurs vivent dans des châteaux forts, protégés par des chevaliers, et les paysans cultivent la terre. Charlemagne est couronné empereur en 800. On bâtit aussi de grandes cathédrales.', examples: ['476 → début du Moyen Âge', '800 → Charlemagne empereur'] }], {
    A: [['date', 'recall', 'En quelle année tombe l’Empire romain d’Occident ?', '476', '800', '1492'], ['charlemagne', 'recall', 'Qui est couronné empereur en 800 ?', 'Charlemagne', 'Auguste', 'Louis XIV'],
      ['chateau', 'recall', 'Où habite le seigneur ?', 'dans un château fort', 'dans une cathédrale', 'dans un aqueduc'], ['chevalier', 'recall', 'Quel guerrier combat à cheval avec une armure ?', 'le chevalier', 'le gladiateur', 'le sénateur'],
      ['cathedrale', 'Écris le mot : grande église très haute, comme Notre-Dame de Paris.', ['cathedrale']]],
    B: [['date', 'recall', 'Quelle période commence en 476 ?', 'le Moyen Âge', 'l’Antiquité', 'la Révolution'], ['charlemagne', 'recall', 'Quel roi des Francs devient empereur en 800 ?', 'Charlemagne', 'Clovis', 'César'],
      ['paysan', 'recall', 'Qui travaille la terre du seigneur ?', 'le paysan', 'le chevalier', 'l’empereur'], ['chateau', 'recall', 'Quelle construction protège le seigneur et ses habitants ?', 'le château fort', 'le Colisée', 'le Parthénon'],
      ['date', 'Écris le nom de la période historique qui commence en 476.', ['moyen age']]] }),
] }];
