import type { Unit } from '../types';
import { ruleLesson as L } from '../builders';

export const francais = (): Unit[] => [{ id: 'u1', title: 'Les bases', lessons: [
  L('fr', 'l1', 'Le nom et l’article', [{ kind: 'rule', title: 'Le nom et l’article', text: 'Un nom désigne une personne, un animal ou une chose. Il est souvent précédé d’un article : défini (le, la, les) quand on parle de quelque chose de précis, indéfini (un, une, des) sinon.', examples: ['le soleil, la lune, les étoiles', 'un chat, une pomme, des livres'] }], {
    A: [['art', 'fill', 'Complète : ___ soleil brille.', 'Le', 'Un', 'Une'], ['art', 'fill', 'Complète : J’ai acheté ___ pomme.', 'une', 'un', 'le'],
      ['nom', 'rule', 'Quel mot est un nom ?', 'maison', 'courir', 'rapide'], ['nom', 'rule', 'Quel mot est un nom ?', 'chien', 'petit', 'manger'],
      ['genre', 'fill', 'Complète : ___ table est ronde.', 'La', 'Le', 'Les'], ['art', 'Écris l’article défini pluriel.', ['les']]],
    B: [['art', 'fill', 'Complète : ___ lune est belle ce soir.', 'La', 'Un', 'Des'], ['art', 'fill', 'Complète : Il y a ___ livre sur la table.', 'un', 'une', 'les'],
      ['nom', 'rule', 'Quel mot est un nom ?', 'jardin', 'dormir', 'joli'], ['nom', 'rule', 'Quel mot est un nom ?', 'fleur', 'vert', 'chanter'],
      ['genre', 'fill', 'Complète : ___ stylos sont sur le bureau.', 'Les', 'Le', 'La'], ['art', 'Écris l’article indéfini féminin singulier.', ['une']]] }),
  L('fr', 'l2', 'Le verbe être', [{ kind: 'rule', title: 'Être au présent', text: 'Le verbe « être » se conjugue ainsi au présent : je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.', examples: ['Je suis content.', 'Nous sommes à l’école.'] }], {
    A: [['etre', 'fill', 'Complète : Je ___ content.', 'suis', 'es', 'est'], ['etre', 'fill', 'Complète : Tu ___ en retard.', 'es', 'est', 'suis'],
      ['etre', 'fill', 'Complète : Nous ___ à l’école.', 'sommes', 'êtes', 'sont'], ['etre', 'fill', 'Complète : Ils ___ amis.', 'sont', 'est', 'êtes'],
      ['etre', 'Écris le verbe : elle ___ (être) fatiguée.', ['est']], ['verbe', 'rule', 'Quel est l’infinitif de « nous sommes » ?', 'être', 'avoir', 'aller']],
    B: [['etre', 'fill', 'Complète : Vous ___ gentils.', 'êtes', 'sommes', 'est'], ['etre', 'fill', 'Complète : Il ___ grand.', 'est', 'es', 'sont'],
      ['etre', 'fill', 'Complète : Elles ___ prêtes.', 'sont', 'êtes', 'suis'], ['etre', 'fill', 'Complète : Je ___ ici.', 'suis', 'es', 'sommes'],
      ['etre', 'Écris le verbe : tu ___ (être) grand.', ['es']], ['verbe', 'rule', 'Quel est l’infinitif de « ils sont » ?', 'être', 'avoir', 'faire']] }),
  L('fr', 'l3', 'Le verbe avoir', [{ kind: 'rule', title: 'Avoir au présent', text: 'Le verbe « avoir » se conjugue : j’ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. Attention : « a » (verbe) s’écrit sans accent, alors que « à » (préposition) en a un.', examples: ['Tu as faim.', 'Elles ont des livres.'] }], {
    A: [['avoir', 'fill', 'Complète : J’___ un chat.', 'ai', 'as', 'a'], ['avoir', 'fill', 'Complète : Tu ___ faim.', 'as', 'a', 'ai'],
      ['avoir', 'fill', 'Complète : Nous ___ un jardin.', 'avons', 'avez', 'ont'], ['avoir', 'fill', 'Complète : Elles ___ des livres.', 'ont', 'a', 'avons'],
      ['avoir', 'Écris le verbe : il ___ (avoir) soif.', ['a']], ['verbe', 'rule', 'Quel est l’infinitif de « vous avez » ?', 'avoir', 'être', 'aller']],
    B: [['avoir', 'fill', 'Complète : Vous ___ raison.', 'avez', 'avons', 'a'], ['avoir', 'fill', 'Complète : Il ___ peur.', 'a', 'as', 'ai'],
      ['avoir', 'fill', 'Complète : Ils ___ chaud.', 'ont', 'avons', 'as'], ['avoir', 'fill', 'Complète : J’___ dix ans.', 'ai', 'a', 'as'],
      ['avoir', 'Écris le verbe : nous ___ (avoir) du temps.', ['avons']], ['verbe', 'rule', 'Quel est l’infinitif de « tu as » ?', 'avoir', 'être', 'faire']] }),
  L('fr', 'l4', 'Le pluriel des noms', [{ kind: 'rule', title: 'Le pluriel des noms', text: 'En général, on ajoute un -s : un chat → des chats. Les noms en -eau et -eu prennent un -x (un bateau → des bateaux, un jeu → des jeux). Les noms en -al font souvent -aux (un cheval → des chevaux).', examples: ['une fleur → des fleurs', 'un journal → des journaux'] }], {
    A: [['pluriel', 'rule', 'Quel est le pluriel de « chat » ?', 'chats', 'chatx', 'chates'], ['pluriel', 'rule', 'Quel est le pluriel de « cheval » ?', 'chevaux', 'chevals', 'chevaus'],
      ['pluriel', 'rule', 'Quel est le pluriel de « jeu » ?', 'jeux', 'jeus', 'jeues'], ['pluriel', 'rule', 'Quel est le pluriel de « bateau » ?', 'bateaux', 'bateaus', 'bateaues'],
      ['pluriel', 'Écris le pluriel de « fleur ».', ['fleurs']], ['pluriel', 'rule', 'Quel groupe est au pluriel ?', 'des livres', 'un livre', 'le livre']],
    B: [['pluriel', 'rule', 'Quel est le pluriel de « maison » ?', 'maisons', 'maisonx', 'maisones'], ['pluriel', 'rule', 'Quel est le pluriel de « journal » ?', 'journaux', 'journals', 'journaus'],
      ['pluriel', 'rule', 'Quel est le pluriel de « cadeau » ?', 'cadeaux', 'cadeaus', 'cadeaues'], ['pluriel', 'rule', 'Quel est le pluriel de « animal » ?', 'animaux', 'animals', 'animaus'],
      ['pluriel', 'Écris le pluriel de « livre ».', ['livres']], ['pluriel', 'rule', 'Quel groupe est au pluriel ?', 'les étoiles', 'une étoile', 'l’étoile']] }),
] }];
