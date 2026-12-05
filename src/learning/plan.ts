import type { Exercise, Learning, Lesson } from '../content/types';
import { lessonsOf } from '../content/catalog';
import { dueConcepts } from './mastery';
import { hash, rng, shuffle } from '../content/rng';
import type { LearningState } from '../services/store';

/** Exercices des leçons déjà terminées, dans la section attribuée à l'utilisateur. */
function pool(l: Learning, ls: LearningState, salt: number): Exercise[] {
  return lessonsOf(l).filter(x => ls.done[x.key]).flatMap(x => x.lesson.exercises(ls.section, salt));
}

/** Révisions : exercices portant sur les notions à revoir (au plus `max`). */
export function reviewExercises(l: Learning, ls: LearningState, day: string, max: number, exclude: string[] = []): Exercise[] {
  const due = dueConcepts(ls.concepts, day).filter(c => !exclude.includes(c));
  if (!due.length) return [];
  const r = rng(hash(l.id + day) + due.length);
  const all = pool(l, ls, hash(day) % 1000).filter(e => e.kind !== 'match' && due.includes(e.concept));
  const out: Exercise[] = []; const used = new Set<string>();
  for (const c of due) {
    const cand = shuffle(all.filter(e => e.concept === c), r)[0];
    if (cand && !used.has(cand.prompt)) { used.add(cand.prompt); out.push({ ...cand, rev: true }); }
    if (out.length >= max) break;
  }
  return out;
}

/** Leçon = exercices de la leçon + quelques révisions de notions plus anciennes. */
export function planLesson(l: Learning, lesson: Lesson, ls: LearningState, day: string): Exercise[] {
  return [...lesson.exercises(ls.section), ...reviewExercises(l, ls, day, 3, lesson.concepts)];
}
export const planReview = (l: Learning, ls: LearningState, day: string) => reviewExercises(l, ls, day, 10);
