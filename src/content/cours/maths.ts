import type { Exercise, Lesson, SectionId, Unit } from '../types';
import { hash, ri, rng, shuffle } from '../rng';

/** Mathématiques : les exercices sont GÉNÉRÉS (mêmes notions et même difficulté dans toutes les sections,
 *  mais avec des nombres et des situations différents). */
type Gen = (r: () => number, s: SectionId) => { q: string; ans: number };

const NAMES: Record<string, string[]> = { A: ['Léa', 'Tom', 'Jade'], B: ['Inès', 'Hugo', 'Noé'], C: ['Zoé', 'Adam', 'Lou'], D: ['Mia', 'Eliott', 'Sacha'] };

const gens: Record<string, Gen> = {
  add: (r) => { const a = ri(r, 12, 79), b = ri(r, 11, 68); return { q: `${a} + ${b} = ?`, ans: a + b }; },
  sub: (r) => { const a = ri(r, 40, 150), b = ri(r, 11, 39); return { q: `${a} − ${b} = ?`, ans: a - b }; },
  mul: (r) => { const a = ri(r, 3, 9), b = ri(r, 3, 10); return { q: `${a} × ${b} = ?`, ans: a * b }; },
  prob: (r, s) => {
    const n = NAMES[s] ?? NAMES.A, who = n[ri(r, 0, n.length - 1)], a = ri(r, 12, 40), b = ri(r, 5, 11), k = ri(r, 3, 6), p = ri(r, 2, 5);
    const t = ri(r, 0, 2), c = ri(r, 5, 30);
    if (t === 0) return { q: `${who} a ${a} billes, en gagne ${b} puis en perd 4. Combien de billes ${who} possède-t-il ou elle à la fin ?`.replace(' possède-t-il ou elle', ' possède'), ans: a + b - 4 };
    if (t === 1) return { q: `${who} achète ${k} paquets de ${p} gâteaux. Combien de gâteaux cela fait-il en tout ?`, ans: k * p };
    return { q: `${who} avait ${a + c} euros et dépense ${a} euros. Combien d’euros reste-t-il à ${who} ?`, ans: c };
  },
};

function mathLesson(id: string, title: string, concept: string, rule: { title: string; text: string; examples: string[] }): Lesson {
  return {
    id, title, concepts: [`ma.${concept}`],
    teach: [{ kind: 'rule', ...rule }],
    exercises(s, salt = 0): Exercise[] {
      const r = rng(hash(id + s) + salt * 7919), out: Exercise[] = [];
      const seen = new Set<string>();
      for (let i = 0; i < 8; i++) {
        let g = gens[concept](r, s); let guard = 0;
        while (seen.has(g.q) && guard++ < 20) g = gens[concept](r, s);
        seen.add(g.q);
        if (i < 6) {
          const set = new Set<number>([g.ans]);
          for (const d of shuffle([1, -1, 2, -2, 10, -10, 3, -3, 5], r)) { if (set.size >= 3) break; if (g.ans + d >= 0) set.add(g.ans + d); }
          const options = shuffle([...set].map(String), r);
          out.push({ kind: 'choice', type: 'solve', concept: `ma.${concept}`, prompt: g.q, options, answer: options.indexOf(String(g.ans)) });
        } else out.push({ kind: 'write', type: 'write', concept: `ma.${concept}`, prompt: `${g.q}\nÉcris le résultat.`, accept: [String(g.ans)] });
      }
      return out;
    },
  };
}

export const maths = (): Unit[] => [{ id: 'u1', title: 'Le calcul pas à pas', lessons: [
  mathLesson('l1', 'Additionner', 'add', { title: 'Additionner', text: 'Additionner, c’est réunir des quantités. On commence par les unités, puis les dizaines. L’ordre ne change pas le résultat : 12 + 30 = 30 + 12.', examples: ['23 + 14 = 37', '45 + 28 = 73 (5 + 8 = 13, je retiens 1)'] }),
  mathLesson('l2', 'Soustraire', 'sub', { title: 'Soustraire', text: 'Soustraire, c’est enlever une quantité. Pour vérifier : le résultat + ce qu’on a enlevé doit redonner le nombre de départ.', examples: ['58 − 20 = 38', '90 − 37 = 53, car 53 + 37 = 90'] }),
  mathLesson('l3', 'Multiplier', 'mul', { title: 'Multiplier', text: 'Multiplier, c’est additionner plusieurs fois le même nombre : 4 × 3 = 4 + 4 + 4. Les tables de multiplication te font gagner du temps.', examples: ['3 × 5 = 15', '7 × 6 = 42'] }),
  mathLesson('l4', 'Résoudre un problème', 'prob', { title: 'Résoudre un problème', text: 'Pour un problème : 1) je lis, 2) je repère les nombres utiles, 3) je choisis l’opération (gagner = +, perdre ou dépenser = −, paquets égaux = ×), 4) je calcule.', examples: ['Tom a 10 billes et en gagne 5 : 10 + 5 = 15.'] }),
] }];
