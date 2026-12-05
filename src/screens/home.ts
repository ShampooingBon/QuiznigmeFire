import gsap from 'gsap';
import { h } from '../core/dom';
import { checkIcon, flameIcon, lockIcon, plusIcon, starIcon } from '../core/icons';
import { sfx } from '../core/audio';
import { todayId } from '../core/date';
import { byId, lessonsOf, unitsOf } from '../content/catalog';
import type { Learning } from '../content/types';
import { dueConcepts, masteredCount } from '../learning/mastery';
import { effectiveStreak, store } from '../services/store';
import { btn, learningIcon, refreshTop, say, show, ui } from './ui';

export const levelOf = (l: Learning, done: Record<string, unknown>) => 1 + unitsOf(l).filter(u => u.lessons.every(x => done[`${u.id}.${x.id}`])).length;
export const globalLevel = () => 1 + Math.floor(Object.values(store.session!.learnings).reduce((n, ls) => n + Object.keys(ls.done).length, 0) / 5);

let openLibrary: () => void = () => undefined, openLesson: (l: Learning, key: string | 'review') => void = () => undefined;
export const wireHome = (lib: () => void, les: (l: Learning, key: string | 'review') => void) => { openLibrary = lib; openLesson = les; };

/** Espace principal : uniquement les apprentissages choisis par l'utilisateur. */
export function home(greet = true) {
  const s = store.session!; refreshTop();
  const cur = s.current && s.learnings[s.current] ? byId(s.current) : undefined;
  void show(() => {
    const chips = h('div', { class: 'chips' }, s.selected.map(id => byId(id)).filter((l): l is Learning => !!l).map(l =>
      h('button', { type: 'button', class: 'chip' + (l.id === s.current ? ' on' : ''), onclick: () => { sfx.click(); s.current = l.id; home(false); } }, learningIcon(l), h('span', {}, l.name))),
      h('button', { type: 'button', class: 'chip add', 'aria-label': 'Ajouter un apprentissage', onclick: () => { sfx.click(); openLibrary(); }, html: plusIcon() }));
    ui.stage.append(chips);
    if (!cur) { ui.stage.append(h('p', { class: 'hint' }, 'Aucun apprentissage pour le moment.'), btn('Ouvrir la bibliothèque', 'indigo', openLibrary)); return; }
    const ls = s.learnings[cur.id], all = lessonsOf(cur), doneN = all.filter(x => ls.done[x.key]).length, day = todayId();
    const due = dueConcepts(ls.concepts, day).length;
    ui.stage.append(
      h('div', { class: 'hero', style: `--c:${cur.color}` }, learningIcon(cur),
        h('div', { class: 'heroinfo' }, h('strong', {}, cur.name), h('span', {}, `Niveau ${levelOf(cur, ls.done)} · ${doneN} / ${all.length} leçons`),
          h('div', { class: 'progress' }, h('i', { style: `width:${all.length ? (doneN / all.length) * 100 : 0}%` }))),
        h('div', { class: 'herostars', title: 'Étoiles gagnées ici' }, h('span', { html: starIcon('ico') }), h('b', {}, `${ls.stars}`))),
      h('div', { class: 'daily' + (s.starToday ? ' got' : '') }, h('span', { html: s.starToday ? starIcon('ico') : flameIcon('ico') }),
        h('span', {}, s.starToday ? 'Étoile du jour gagnée ! Reviens demain pour entretenir ta flamme.' : 'Fais une leçon aujourd’hui pour gagner ton étoile et entretenir ta flamme.')));
    if (due > 0) ui.stage.append(h('button', { type: 'button', class: 'review', onclick: () => { sfx.click(); openLesson(cur, 'review'); } },
      h('b', {}, '🔁 Révision'), h('span', {}, `${due} notion${due > 1 ? 's' : ''} à revoir · ${masteredCount(ls.concepts)} maîtrisée${masteredCount(ls.concepts) > 1 ? 's' : ''}`)));
    // parcours : unités et leçons, débloquées dans l'ordre
    let unlocked = true; const path = h('div', { class: 'path' }); let k = 0;
    for (const u of unitsOf(cur)) {
      path.append(h('h3', { class: 'unit' }, u.title));
      for (const l of u.lessons) {
        const key = `${u.id}.${l.id}`, d = ls.done[key], state = d ? 'done' : unlocked ? 'now' : 'lock'; if (!d) unlocked = false;
        const node = h('button', { type: 'button', class: `node ${state}`, style: `--o:${Math.sin(k++ * 1.2) * 46}px`, disabled: state === 'lock', 'aria-label': `${l.title}${state === 'lock' ? ' (verrouillée)' : ''}`,
          onclick: () => { sfx.click(); openLesson(cur, key); } },
          h('span', { class: 'bubble', html: state === 'done' ? checkIcon() : state === 'lock' ? lockIcon() : flameIcon('ico') }),
          h('span', { class: 'ntitle' }, l.title), d ? h('small', {}, `${d.best} %`) : null);
        path.append(node);
      }
    }
    ui.stage.append(path);
    gsap.from('.node', { opacity: 0, scale: 0.85, duration: 0.3, stagger: 0.05, delay: 0.1 });
  });
  if (greet) void say(`Salut ${s.profileName || s.username} ! ${effectiveStreak(s.stats) > 0 ? 'Ta flamme brûle encore, continue !' : 'Prêt pour ta leçon du jour ?'}`);
}
