/** Sections internes : réservées au code, JAMAIS affichées. Pour en ajouter : compléter cette liste
 *  puis fournir les variantes correspondantes dans les cours (voir content/README dans le README du projet). */
export type SectionId = 'A' | 'B' | 'C' | 'D';
export const ACTIVE_SECTIONS: SectionId[] = ['A', 'B'];

export type ExType = 'recognize' | 'translate' | 'fill' | 'write' | 'match' | 'rule' | 'solve' | 'logic' | 'recall';

interface ExBase { concept: string; type: ExType; prompt: string; hint?: string; rev?: boolean }
export interface ChoiceEx extends ExBase { kind: 'choice'; options: string[]; answer: number }
export interface WriteEx extends ExBase { kind: 'write'; accept: string[] }
export interface MatchEx extends ExBase { kind: 'match'; pairs: { l: string; r: string; concept: string }[] }
export type Exercise = ChoiceEx | WriteEx | MatchEx;

export type TeachCard =
  | { kind: 'words'; items: { t: string; f: string; note?: string }[] }
  | { kind: 'rule'; title: string; text: string; examples?: string[] };

export interface Lesson {
  id: string; title: string;
  teach: TeachCard[];
  /** Notions travaillées (sert au suivi des difficultés et aux révisions). */
  concepts: string[];
  /** Exercices de la leçon pour une section donnée. `salt` varie les tirages (révisions). */
  exercises: (s: SectionId, salt?: number) => Exercise[];
}
export interface Unit { id: string; title: string; lessons: Lesson[] }

export interface Learning {
  id: string;
  kind: 'language' | 'subject';
  name: string;
  /** drapeau (langues) ou icône (matières) */
  flag?: string; icon?: string; code?: string;
  color: string;
  /** false : visible dans la bibliothèque mais pas encore ajoutable */
  soon?: boolean;
  units: () => Unit[];
}
