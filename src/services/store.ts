import type { SectionId } from '../content/types';
import type { Mastery } from '../learning/mastery';
import { todayId, addDays } from '../core/date';

export interface Avatar { kind: 'preset' | 'upload'; id?: string; data?: string }
export interface Prefs { notif: boolean; hour: number }
export interface Stats { stars: number; streak: number; best: number; lastDay: string }
export interface LearningState {
  id: string; section: SectionId; startedAt: number;
  done: Record<string, { n: number; best: number }>;
  concepts: Record<string, Mastery>; weak: Record<string, number>; stars: number;
}
export interface Session {
  uid: string; username: string; profileName: string; avatar: Avatar; createdAt: number;
  selected: string[]; stats: Stats; learnings: Record<string, LearningState>; prefs: Prefs;
  current: string | null; starToday: boolean;
}
export const store: { session: Session | null } = { session: null };

/** Série affichée : une série non entretenue hier ou aujourd'hui est remise à zéro. */
export function effectiveStreak(s: Stats, day = todayId()): number {
  return s.lastDay === day || s.lastDay === addDays(day, -1) ? s.streak : 0;
}

export const PRESET_AVATARS: Record<string, { emoji: string; bg: string }> = {
  chat: { emoji: '🐱', bg: '#ffd9a8' }, renard: { emoji: '🦊', bg: '#ffc9a0' }, panda: { emoji: '🐼', bg: '#d9e2ff' },
  lion: { emoji: '🦁', bg: '#ffe49c' }, grenouille: { emoji: '🐸', bg: '#c9f0c9' }, pieuvre: { emoji: '🐙', bg: '#f6c9e6' },
  hibou: { emoji: '🦉', bg: '#e6d3b8' }, tortue: { emoji: '🐢', bg: '#bfe8d4' }, fusee: { emoji: '🚀', bg: '#d4d4f5' }, etoile: { emoji: '⭐', bg: '#fff0a8' },
};
