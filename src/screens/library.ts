import { h } from '../core/dom';
import { checkIcon, plusIcon } from '../core/icons';
import { sfx } from '../core/audio';
import { LANGUAGES, SUBJECTS } from '../content/catalog';
import type { Learning } from '../content/types';
import { addLearning } from '../services/progress';
import { store } from '../services/store';
import { learningIcon, pageHead, say, show, toast, ui } from './ui';

let backFn: () => void = () => undefined;
export const wireLibrary = (fn: () => void) => { backFn = fn; };

/** 📚 Bibliothèque + : tous les apprentissages disponibles (langues et matières). Le français n'est PAS dans « Langues ». */
export function library(tab: 'langues' | 'matieres' = 'langues') {
  void show(() => {
    const s = store.session!;
    const list = tab === 'langues' ? LANGUAGES : SUBJECTS;
    const tabs = h('div', { class: 'tabs', role: 'tablist' },
      h('button', { type: 'button', role: 'tab', class: 'tab' + (tab === 'langues' ? ' on' : ''), onclick: () => { sfx.click(); library('langues'); } }, 'Langues'),
      h('button', { type: 'button', role: 'tab', class: 'tab' + (tab === 'matieres' ? ' on' : ''), onclick: () => { sfx.click(); library('matieres'); } }, 'Matières'));
    const row = (l: Learning) => {
      const added = !!s.learnings[l.id];
      const action = added ? h('span', { class: 'added' }, h('span', { html: checkIcon('ico') }), 'Déjà ajouté')
        : l.soon ? h('span', { class: 'soon' }, 'Bientôt')
        : h('button', { type: 'button', class: 'addbtn', 'aria-label': `Ajouter ${l.name}`, html: plusIcon(), onclick: async (e: Event) => {
          const b = e.currentTarget as HTMLButtonElement; b.disabled = true; sfx.click();
          try { await addLearning(l.id); sfx.good(); toast(`${l.name} ajouté à ton espace !`); library(tab); }
          catch { toast('Ajout impossible pour le moment.'); b.disabled = false; }
        } });
      return h('div', { class: 'libitem' }, learningIcon(l), h('span', { class: 'libname' }, l.name), action);
    };
    ui.stage.append(pageHead('📚 Bibliothèque', backFn), tabs, h('div', { class: 'liblist' }, list.map(row)));
  });
  void say(tab === 'langues' ? 'Voici les langues disponibles. Appuie sur + pour en ajouter une !' : 'Voici les matières disponibles. Appuie sur + pour en ajouter une !');
}
