import type { ChoiceEx, Exercise, Lesson, SectionId, TeachCard, WriteEx } from './types';
import { hash, rng, shuffle, norm } from './rng';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Mot : [langue apprise, français, note de prononciation/genre?] */
export type Word = [string, string, string?];
/** Phrase à trou : [phrase avec ___, mot attendu (= un mot de la leçon), traduction française] */
export type Sentence = [string, string, string];

/** Leçon de vocabulaire : « Nouveaux mots » → reconnaître → associer → traduire → compléter → écrire.
 *  Les sections (A, B…) travaillent les MÊMES mots mais avec des phrases différentes. */
export function vocabLesson(course: string, id: string, title: string, words: Word[], sentences: Partial<Record<SectionId, Sentence[]>>, askLang: string): Lesson {
  const cid = (t: string) => `${course}:${t}`;
  const teach: TeachCard[] = [{ kind: 'words', items: words.map(([t, f, note]) => ({ t, f, note })) }];
  return {
    id, title, teach, concepts: words.map(w => cid(w[0])),
    exercises(s, salt = 0) {
      const r = rng(hash(id + s) + salt * 7919);
      const out: Exercise[] = [];
      const pick = (right: string, pool: string[]): { options: string[]; answer: number } => {
        const others = shuffle(pool.filter(x => x !== right), r).slice(0, 2);
        const options = shuffle([right, ...others], r); return { options, answer: options.indexOf(right) };
      };
      const order = shuffle(words, r);
      for (const [t, f] of order) out.push({ kind: 'choice', type: 'recognize', concept: cid(t), prompt: `Que veut dire « ${t} » ?`, ...pick(f, words.map(w => w[1])) } as ChoiceEx);
      out.push({ kind: 'match', type: 'match', concept: cid(words[0][0]), prompt: 'Associe chaque mot à sa traduction', pairs: shuffle(words, r).map(([t, f]) => ({ l: t, r: f, concept: cid(t) })) });
      for (const [t, f] of shuffle(words, r)) out.push({ kind: 'choice', type: 'translate', concept: cid(t), prompt: `Comment dit-on « ${f} » en ${askLang} ?`, ...pick(t, words.map(w => w[0])) } as ChoiceEx);
      for (const [text, ans, fr] of sentences[s] ?? sentences.A ?? []) {
        const start = text.startsWith('___'); const f = (x: string) => (start ? cap(x) : x);
        const p = pick(ans, words.map(w => w[0]));
        out.push({ kind: 'choice', type: 'fill', concept: cid(ans), prompt: `${text}\n(${fr})`, options: p.options.map(f), answer: p.answer } as ChoiceEx);
      }
      for (const [t, f] of shuffle(words, r).slice(0, 2)) out.push({ kind: 'write', type: 'write', concept: cid(t), prompt: `Écris en ${askLang} : « ${f} »`, accept: [t] } as WriteEx);
      return out;
    },
  };
}

/** Tuples compacts pour les leçons « règle + exercices ». */
export type Q = [concept: string, type: 'rule' | 'fill' | 'logic' | 'recall', prompt: string, right: string, w1: string, w2: string];
export type W = [concept: string, prompt: string, accept: string[]];
const isW = (x: Q | W): x is W => Array.isArray(x[2]) ;

export function ruleLesson(course: string, id: string, title: string, teach: TeachCard[], variants: Partial<Record<SectionId, (Q | W)[]>>): Lesson {
  const concepts = new Set<string>();
  Object.values(variants).forEach(v => v?.forEach(x => concepts.add(`${course}.${x[0]}`)));
  return {
    id, title, teach, concepts: [...concepts],
    exercises(s, salt = 0) {
      const r = rng(hash(id + s) + salt * 7919);
      return (variants[s] ?? variants.A ?? []).map((x): Exercise => {
        if (isW(x)) return { kind: 'write', type: 'write', concept: `${course}.${x[0]}`, prompt: x[1], accept: x[2] };
        const [c, type, prompt, right, w1, w2] = x; const options = shuffle([right, w1, w2], r);
        return { kind: 'choice', type, concept: `${course}.${c}`, prompt, options, answer: options.indexOf(right) };
      });
    },
  };
}
export { norm };
