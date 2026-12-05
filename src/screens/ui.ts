import gsap from 'gsap';
import { Mascot } from '../core/mascot';
import type { Theme } from '../core/seasons';
import { h, $ } from '../core/dom';
import { FLAGS, SUBJECT_ICONS, genericFlag, flameIcon, starIcon, backIcon } from '../core/icons';
import { sfx } from '../core/audio';
import type { Learning } from '../content/types';
import { PRESET_AVATARS, effectiveStreak, store, type Avatar } from '../services/store';

/** Éléments partagés de l'interface (chat, bulle, zone de contenu). Initialisés une fois par main.ts. */
export const ui = {} as { theme: Theme; mascot: Mascot; bubble: HTMLElement; stage: HTMLElement; bar: HTMLElement; game: HTMLElement };

export function initUi(theme: Theme) {
  ui.theme = theme; ui.game = $('game'); ui.bubble = $('bubble'); ui.stage = $('stage'); ui.bar = $('bar');
  ui.mascot = new Mascot($('cat'), theme);
  ui.bubble.onclick = () => ui.mascot.skip();
}
export const say = (t: string, speed?: number) => ui.mascot.say(ui.bubble, t, speed);

/** Transition entre deux écrans : fondu sortant, nouveau contenu, fondu entrant. */
export async function show(render: () => void, opts: { compact?: boolean } = {}) {
  await gsap.to(ui.stage, { opacity: 0, y: 8, duration: 0.14 });
  ui.stage.innerHTML = ''; ui.bar.textContent = ''; ui.bar.className = '';
  ui.game.classList.toggle('compact', !!opts.compact);
  window.scrollTo({ top: 0 });
  render();
  gsap.fromTo(ui.stage, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.26, clearProps: 'transform' });
}

export function btn(label: string, cls: string, onClick: () => void, extra: Record<string, unknown> = {}) {
  return h('button', { class: `btn ${cls}`, type: 'button', onclick: () => { sfx.click(); onClick(); }, ...extra }, h('span', {}, label));
}
export const backBtn = (label: string, fn: () => void) => btn(label, 'ghost', fn);
export const pageHead = (title: string, back: () => void) =>
  h('div', { class: 'pagehead' }, h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Retour', html: backIcon(), onclick: () => { sfx.click(); back(); } }), h('h2', {}, title));

export function toast(msg: string) {
  const t = h('div', { class: 'toast', role: 'status' }, msg); document.body.append(t);
  gsap.fromTo(t, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25 });
  gsap.to(t, { opacity: 0, delay: 2.8, duration: 0.3, onComplete: () => t.remove() });
}

export const flagEl = (key?: string, code = '??') => h('span', { class: 'flag', html: (key && FLAGS[key]) || genericFlag(code) });
/** Icône d'un apprentissage : drapeau (langue) ou pictogramme (matière). */
export const learningIcon = (l: Learning) => l.kind === 'language' ? flagEl(l.flag, l.code) : h('span', { class: 'sicon', html: SUBJECT_ICONS[l.icon ?? 'maths'] });

export function avatarEl(a: Avatar, size = 56) {
  const el = h('span', { class: 'avatar', style: `width:${size}px;height:${size}px;font-size:${Math.round(size * 0.55)}px` });
  if (a.kind === 'upload' && a.data) el.append(h('img', { src: a.data, alt: '' }));
  else { const p = PRESET_AVATARS[a.id ?? 'chat'] ?? PRESET_AVATARS.chat; el.style.background = p.bg; el.textContent = p.emoji; }
  return el;
}

/** Compteurs étoiles et flammes de la barre supérieure. */
export function refreshTop(pulse?: 'star' | 'flame') {
  const c = $('counters'); const s = store.session; c.innerHTML = '';
  if (!s) return;
  const fl = h('span', { class: 'counter fire', title: 'Série de flammes' }, h('span', { html: flameIcon('ico') }), h('b', {}, effectiveStreak(s.stats)));
  const st = h('span', { class: 'counter star', title: 'Étoiles' }, h('span', { html: starIcon('ico') }), h('b', {}, s.stats.stars));
  c.append(fl, st);
  if (pulse) gsap.fromTo(pulse === 'star' ? st : fl, { scale: 1.5 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1.4,0.4)' });
}
