import { arrayUnion, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
import { fb } from '../core/firebase';
import { addDays, todayId } from '../core/date';
import { ACTIVE_SECTIONS, type SectionId } from '../content/types';
import { applyOutcomes, applyWeakTypes, type Outcome } from '../learning/mastery';
import { store, type LearningState } from './store';

const emptyCounts = () => Object.fromEntries(ACTIVE_SECTIONS.map(s => [s, 0])) as Record<SectionId, number>;

/** Ajoute un apprentissage : crée une progression indépendante et attribue AUTOMATIQUEMENT une section interne.
 *  La répartition est équilibrée (compteurs partagés, mise à jour dans une transaction) et enregistrée :
 *  l'utilisateur garde la même section à chaque connexion. Aucune progression existante n'est touchée. */
export async function addLearning(learningId: string): Promise<LearningState> {
  const { db } = fb(); const s = store.session!;
  if (s.learnings[learningId]) return s.learnings[learningId]; // jamais deux fois le même apprentissage
  const lref = doc(db, 'users', s.uid, 'learnings', learningId), cref = doc(db, 'sectionCounts', learningId), uref = doc(db, 'users', s.uid);
  const section = await runTransaction(db, async tx => {
    const [l, c] = await Promise.all([tx.get(lref), tx.get(cref)]);
    if (l.exists()) return l.data().section as SectionId;
    const counts = { ...emptyCounts(), ...(c.data() ?? {}) } as Record<SectionId, number>;
    const min = Math.min(...ACTIVE_SECTIONS.map(x => counts[x]));
    const ties = ACTIVE_SECTIONS.filter(x => counts[x] === min);
    const pick = ties[Math.floor(Math.random() * ties.length)];
    tx.set(cref, { ...counts, [pick]: counts[pick] + 1 });
    tx.set(lref, { section: pick, startedAt: serverTimestamp(), done: {}, concepts: {}, weak: {}, stars: 0 });
    tx.update(uref, { selected: arrayUnion(learningId) });
    return pick;
  });
  const ls: LearningState = { id: learningId, section, startedAt: Date.now(), done: {}, concepts: {}, weak: {}, stars: 0 };
  s.learnings[learningId] = ls; if (!s.selected.includes(learningId)) s.selected.push(learningId);
  s.current ??= learningId;
  return ls;
}

export interface LessonResult { starEarned: boolean; starError: boolean; streak: number; stars: number }

/** Enregistre une leçon terminée (notions, difficultés), puis tente de créditer l'étoile du jour.
 *  UNE SEULE ÉTOILE PAR JOUR : le document « days/AAAA-MM-JJ » ne peut être créé qu'une fois, et les règles
 *  Firestore refusent toute étoile sans lui — impossible d'en gagner deux, même sur un autre appareil. */
export async function completeLesson(learningId: string, lessonKey: string | null, outcomes: Outcome[], correct: number, total: number): Promise<LessonResult> {
  const { db } = fb(); const s = store.session!, day = todayId();
  const lref = doc(db, 'users', s.uid, 'learnings', learningId);
  const acc = total ? correct / total : 0;
  const ls = await runTransaction(db, async tx => {
    const snap = await tx.get(lref); const v = snap.data() ?? {};
    const done = { ...(v.done ?? {}) };
    if (lessonKey) { const prev = done[lessonKey] ?? { n: 0, best: 0 }; done[lessonKey] = { n: prev.n + 1, best: Math.max(prev.best, Math.round(acc * 100)) }; }
    const concepts = applyOutcomes(v.concepts ?? {}, outcomes, day), weak = applyWeakTypes(v.weak ?? {}, outcomes);
    tx.update(lref, { done, concepts, weak });
    return { done, concepts, weak };
  });
  Object.assign(s.learnings[learningId], ls);

  // Étoile du jour + flamme
  const sref = doc(db, 'users', s.uid, 'meta', 'stats'), dref = doc(db, 'users', s.uid, 'days', day);
  try {
    const out = await runTransaction(db, async tx => {
      const [st, d] = await Promise.all([tx.get(sref), tx.get(dref)]);
      const cur = (st.data() ?? { stars: 0, streak: 0, best: 0, lastDay: '' }) as typeof s.stats;
      if (d.exists()) return { earned: false, stats: cur, learnStars: s.learnings[learningId].stars };
      const streak = cur.lastDay === addDays(day, -1) ? cur.streak + 1 : 1;
      const stats = { stars: cur.stars + 1, streak, best: Math.max(cur.best, streak), lastDay: day };
      const learnStars = (s.learnings[learningId].stars ?? 0) + 1;
      tx.set(dref, { learningId, at: serverTimestamp() });
      tx.set(sref, stats); tx.update(lref, { stars: learnStars });
      return { earned: true, stats, learnStars };
    });
    s.stats = out.stats; s.learnings[learningId].stars = out.learnStars;
    s.starToday = true;
    return { starEarned: out.earned, starError: false, streak: out.stats.streak, stars: out.stats.stars };
  } catch {
    return { starEarned: false, starError: true, streak: s.stats.streak, stars: s.stats.stars };
  }
}
