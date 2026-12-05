import { addDays } from '../core/date';

/** Suivi d'une notion : on ne garde PAS toutes les réponses, seulement l'état utile pour réviser. */
export interface Mastery { b: number; w: number; n: number; d: string } // boîte 0-5, erreurs, vues, prochaine révision
const GAPS = [0, 1, 2, 4, 7, 14];

export interface Outcome { concept: string; type: string; ok: boolean }

/** Met à jour les notions après une leçon (une seule évolution par notion et par leçon). */
export function applyOutcomes(prev: Record<string, Mastery>, outcomes: Outcome[], day: string): Record<string, Mastery> {
  const next: Record<string, Mastery> = { ...prev };
  const by = new Map<string, Outcome[]>();
  for (const o of outcomes) by.set(o.concept, [...(by.get(o.concept) ?? []), o]);
  for (const [concept, list] of by) {
    const m = next[concept] ?? { b: 0, w: 0, n: 0, d: day };
    const wrong = list.filter(o => !o.ok).length;
    const b = wrong === 0 ? Math.min(5, m.b + 1) : Math.max(0, m.b - 1);
    next[concept] = { b, w: m.w + wrong, n: m.n + list.length, d: addDays(day, GAPS[b]) };
  }
  return next;
}

export function applyWeakTypes(prev: Record<string, number>, outcomes: Outcome[]): Record<string, number> {
  const next = { ...prev };
  for (const o of outcomes) if (!o.ok) next[o.type] = (next[o.type] ?? 0) + 1;
  return next;
}

/** Notions à réviser : échéance atteinte, les plus fragiles d'abord. Une notion bien maîtrisée revient rarement. */
export function dueConcepts(c: Record<string, Mastery>, day: string): string[] {
  return Object.entries(c).filter(([, m]) => m.d <= day)
    .sort((a, b) => a[1].b - b[1].b || b[1].w - a[1].w).map(([k]) => k);
}
export const masteredCount = (c: Record<string, Mastery>) => Object.values(c).filter(m => m.b >= 4).length;
