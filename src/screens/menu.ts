import gsap from 'gsap';
import { h } from '../core/dom';
import { sfx } from '../core/audio';

export interface MenuActions { notes: () => void; library: () => void; profile: () => void; share: () => void; logout: () => void }

/** Menu à trois petits points : notes de mise à jour, autres fonctions (bibliothèque…), partage des scores. */
export function openMenu(a: MenuActions) {
  if (document.getElementById('menu')) return closeMenu();
  const close = closeMenu;
  const go = (fn: () => void) => () => { sfx.click(); close(); fn(); };
  const sub = h('div', { class: 'submenu', hidden: true },
    h('button', { type: 'button', class: 'mitem', onclick: go(a.library) }, '📚 Bibliothèque +'),
    h('button', { type: 'button', class: 'mitem', onclick: go(a.profile) }, '👤 Mon profil et notifications'));
  const more = h('button', { type: 'button', class: 'mitem', 'aria-expanded': 'false', onclick: () => { sfx.click(); sub.hidden = !sub.hidden; more.setAttribute('aria-expanded', String(!sub.hidden)); } }, 'Autres fonctions ▾');
  const panel = h('div', { class: 'menu', id: 'menu', role: 'menu' },
    h('button', { type: 'button', class: 'mitem', onclick: go(a.notes) }, '📝 Notes de mise à jour'),
    more, sub,
    h('button', { type: 'button', class: 'mitem', onclick: go(a.share) }, '🔥 Partager mes scores'),
    h('button', { type: 'button', class: 'mitem out', onclick: go(a.logout) }, 'Se déconnecter'));
  const back = h('div', { class: 'menuback', id: 'menuback', onclick: close });
  document.body.append(back, panel);
  gsap.fromTo(panel, { opacity: 0, y: -8, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.18 });
}
export function closeMenu() { document.getElementById('menu')?.remove(); document.getElementById('menuback')?.remove(); }
