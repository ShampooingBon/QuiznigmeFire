import { h } from '../core/dom';
import { RELEASE_NOTES } from '../content/releaseNotes';
import { pageHead, say, show, ui } from './ui';

let backFn: () => void = () => undefined;
export const wireNotes = (fn: () => void) => { backFn = fn; };

export function releaseNotes() {
  void show(() => {
    ui.stage.append(pageHead('Notes de mise à jour', backFn),
      RELEASE_NOTES.length === 0
        ? h('p', { class: 'notice' }, 'Pas encore disponible — aucune mise à jour publiée pour le moment.')
        : h('div', { class: 'liblist' }, RELEASE_NOTES.map(n => h('article', { class: 'note' }, h('h3', {}, `${n.title} · v${n.version}`), h('small', {}, n.date), h('ul', {}, n.items.map(i => h('li', {}, i)))))));
  });
  void say(RELEASE_NOTES.length ? 'Voici les nouveautés !' : 'Pas encore de nouveautés à te raconter. Reviens bientôt !');
}
