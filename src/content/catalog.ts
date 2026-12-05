import type { Learning } from './types';
import { enGB, enUS, de, es, el, it, ru } from './courses/langues';
import { maths } from './courses/maths';
import { francais } from './courses/francais';
import { enigmes } from './courses/enigmes';
import { histoire } from './courses/histoire';
import { sport } from './courses/sport';

const none = () => [];

/** ── LANGUES ───────────────────────────────────────────────────────────────
 *  Le français n'apparaît pas ici : il est proposé comme MATIÈRE. L'anglais britannique et
 *  l'anglais américain sont deux parcours distincts (drapeaux, contenus et progressions séparés).
 *  Pour ajouter une langue : un nouveau fichier de cours + une ligne ici (drapeau dans core/icons.ts). */
export const LANGUAGES: Learning[] = [
  { id: 'lang-en-gb', kind: 'language', name: 'Anglais britannique', flag: 'gb', color: '#c8102e', units: enGB },
  { id: 'lang-en-us', kind: 'language', name: 'Anglais américain', flag: 'us', color: '#3c3b6e', units: enUS },
  { id: 'lang-de', kind: 'language', name: 'Allemand', flag: 'de', color: '#dd0000', units: de },
  { id: 'lang-es', kind: 'language', name: 'Espagnol', flag: 'es', color: '#c60b1e', units: es },
  { id: 'lang-el', kind: 'language', name: 'Grec', flag: 'gr', color: '#0d5eaf', units: el },
  { id: 'lang-it', kind: 'language', name: 'Italien', flag: 'it', color: '#009246', units: it },
  { id: 'lang-ru', kind: 'language', name: 'Russe', flag: 'ru', color: '#0039a6', units: ru },
  // Langues annoncées : visibles dans la bibliothèque, ajoutables quand leur contenu sera prêt.
  { id: 'lang-pt', kind: 'language', name: 'Portugais', code: 'PT', color: '#6b69b8', soon: true, units: none },
  { id: 'lang-nl', kind: 'language', name: 'Néerlandais', flag: 'nl', color: '#21468b', soon: true, units: none },
  { id: 'lang-ja', kind: 'language', name: 'Japonais', flag: 'jp', color: '#bc002d', soon: true, units: none },
  { id: 'lang-ko', kind: 'language', name: 'Coréen', code: 'KO', color: '#6b69b8', soon: true, units: none },
  { id: 'lang-zh', kind: 'language', name: 'Chinois', flag: 'cn', color: '#de2910', soon: true, units: none },
  { id: 'lang-ar', kind: 'language', name: 'Arabe', code: 'AR', color: '#6b69b8', soon: true, units: none },
  { id: 'lang-tr', kind: 'language', name: 'Turc', code: 'TR', color: '#6b69b8', soon: true, units: none },
  { id: 'lang-pl', kind: 'language', name: 'Polonais', flag: 'pl', color: '#dc143c', soon: true, units: none },
];

/** ── MATIÈRES ──────────────────────────────────────────────────────────────
 *  Pour ajouter une matière : un fichier de cours + une ligne ici + une icône dans core/icons.ts. */
export const SUBJECTS: Learning[] = [
  { id: 'subj-maths', kind: 'subject', name: 'Mathématiques', icon: 'maths', color: '#4338ca', units: maths },
  { id: 'subj-francais', kind: 'subject', name: 'Français', icon: 'livre', color: '#2e9e5b', units: francais },
  { id: 'subj-enigmes', kind: 'subject', name: 'Énigmes', icon: 'enigme', color: '#f08a1c', units: enigmes },
  { id: 'subj-histoire', kind: 'subject', name: 'Histoire', icon: 'temple', color: '#b8860b', units: histoire },
  { id: 'subj-sport', kind: 'subject', name: 'Sport', icon: 'ballon', color: '#2b8a3e', units: sport },
];

export const ALL: Learning[] = [...LANGUAGES, ...SUBJECTS];
export const byId = (id: string) => ALL.find(l => l.id === id);

const cache = new Map<string, ReturnType<Learning['units']>>();
export const unitsOf = (l: Learning) => { if (!cache.has(l.id)) cache.set(l.id, l.units()); return cache.get(l.id)!; };
export const lessonsOf = (l: Learning) => unitsOf(l).flatMap(u => u.lessons.map(x => ({ unit: u, lesson: x, key: `${u.id}.${x.id}` })));
