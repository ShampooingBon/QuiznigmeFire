import gsap from 'gsap';
import { h } from '../core/dom';
import { checkIcon, flameIcon, starIcon } from '../core/icons';
import { sfx } from '../core/audio';
import { todayId } from '../core/date';
import { lessonsOf } from '../content/catalog';
import { norm, shuffle, rng } from '../content/rng';
import type { ChoiceEx, Exercise, Learning, MatchEx, TeachCard, WriteEx } from '../content/types';
import type { Outcome } from '../learning/mastery';
import { planLesson, planReview } from '../learning/plan';
import { completeLesson } from '../services/progress';
import { store } from '../services/store';
import { btn, refreshTop, say, show, toast, ui } from './ui';

let back: () => void = () => undefined;
export const wireLesson = (fn: () => void) => { back = fn; };

/** Ouvre une leçon (ou une séance de révision) : découverte → exercices → résultat. */
export function openLesson(l: Learning, key: string | 'review') {
  const s = store.session!, ls = s.learnings[l.id], day = todayId();
  if (key === 'review') {
    const plan = planReview(l, ls, day);
    if (!plan.length) { toast('Rien à réviser pour le moment !'); return back(); }
    void say('Révisons ce qui demande un petit rappel !'); return runExercises(l, null, 'Révision', plan);
  }
  const found = lessonsOf(l).find(x => x.key === key); if (!found) return back();
  const plan = planLesson(l, found.lesson, ls, day);
  teach(l, found.key, found.lesson.title, found.lesson.teach, plan);
}

// ── Découverte des notions ───────────────────────────────────────────────────
function teach(l: Learning, key: string, title: string, cards: TeachCard[], plan: Exercise[]) {
  let i = 0;
  const showCard = () => {
    const c = cards[i]; const last = i === cards.length - 1;
    void show(() => {
      ui.bar.textContent = title;
      const body = c.kind === 'words'
        ? h('div', { class: 'teach' }, h('span', { class: 'newbadge' }, '✨ Nouveaux mots'),
          h('ul', { class: 'words' }, c.items.map(w => h('li', {}, h('b', {}, w.t), h('span', {}, w.f), w.note ? h('small', {}, w.note) : null))))
        : h('div', { class: 'teach' }, h('span', { class: 'newbadge' }, '💡 Nouvelle notion'), h('h3', {}, c.title), h('p', {}, c.text),
          c.examples ? h('ul', { class: 'examples' }, c.examples.map(e => h('li', {}, e))) : null);
      ui.stage.append(body, btn(last ? 'C’est parti, aux exercices !' : 'Suivant', 'indigo', () => { if (last) runExercises(l, key, title, plan); else { i++; showCard(); } }),
        btn('← Quitter', 'ghost', back));
      gsap.from('.words li, .examples li', { opacity: 0, x: -14, duration: 0.3, stagger: 0.12, delay: 0.15 });
    }, { compact: true });
    void say(c.kind === 'words' ? 'Voici de nouveaux mots à découvrir ! Lis-les bien.' : 'Voici une nouvelle notion. Lis l’explication avant de t’exercer.');
  };
  showCard();
}

// ── Exercices ────────────────────────────────────────────────────────────────
function runExercises(l: Learning, key: string | null, title: string, plan: Exercise[]) {
  const outcomes: Outcome[] = []; let correct = 0, idx = 0;
  const next = () => {
    if (idx >= plan.length) return finish(l, key, outcomes, correct, plan.length);
    const ex = plan[idx++];
    void show(() => {
      ui.bar.className = 'lessonbar'; ui.bar.innerHTML = '';
      ui.bar.append(h('span', {}, `${title} · ${idx} / ${plan.length}${ex.rev ? ' · 🔁 révision' : ''}`), h('div', { class: 'progress' }, h('i', { style: `width:${((idx - 1) / plan.length) * 100}%` })));
      const done = (res: { ok: boolean; outs: Outcome[] }) => {
        outcomes.push(...res.outs); if (res.ok) correct++;
        sfx[res.ok ? 'good' : 'bad'](); if (res.ok) ui.mascot.cheer();
        gsap.to('.lessonbar .progress i', { width: `${(idx / plan.length) * 100}%`, duration: 0.3 });
        window.setTimeout(next, res.ok ? 750 : 1500);
      };
      if (ex.kind === 'choice') choice(ex, done); else if (ex.kind === 'write') write(ex, done); else match(ex, done);
    }, { compact: true });
  };
  next();
}

type Done = (r: { ok: boolean; outs: Outcome[] }) => void;
const fbEl = () => h('p', { class: 'feedback' });

function choice(ex: ChoiceEx, done: Done) {
  const fb = fbEl(); let tries = 0, over = false;
  void say(ex.prompt, 18);
  const buttons = ex.options.map((o, k) => {
    const b = h('button', { type: 'button', class: 'btn indigo', onclick: () => {
      if (over) return; sfx.click();
      if (k === ex.answer) { over = true; b.classList.add('ok'); fb.textContent = '✔ Bravo !'; done({ ok: tries === 0, outs: [{ concept: ex.concept, type: ex.type, ok: tries === 0 }] }); return; }
      tries++; sfx.bad(); b.classList.add('ko'); (b as HTMLButtonElement).disabled = true;
      gsap.fromTo(b, { x: -8 }, { x: 0, duration: 0.4, ease: 'elastic.out(2,0.3)' });
      if (tries >= 2) { over = true; buttons[ex.answer].classList.add('ok'); fb.textContent = 'La bonne réponse est en vert.'; done({ ok: false, outs: [{ concept: ex.concept, type: ex.type, ok: false }] }); }
      else fb.textContent = 'Pas tout à fait… essaie encore !';
    } }, h('span', {}, o));
    return b;
  });
  ui.stage.append(...buttons, fb);
  gsap.from(buttons, { opacity: 0, y: 12, duration: 0.3, stagger: 0.07 });
}

function write(ex: WriteEx, done: Done) {
  const fb = fbEl(); let tries = 0, over = false;
  const input = h('input', { class: 'input big', type: 'text', autocomplete: 'off', autocapitalize: 'none', spellcheck: false, placeholder: 'Ta réponse' }) as HTMLInputElement;
  void say(ex.prompt, 18);
  const ok = (good: boolean) => { over = true; input.disabled = true; done({ ok: good && tries === 0, outs: [{ concept: ex.concept, type: ex.type, ok: good && tries === 0 }] }); };
  const submit = () => {
    if (over || !input.value.trim()) return;
    if (ex.accept.some(a => norm(a) === norm(input.value))) { input.classList.add('okfield'); fb.textContent = '✔ Bravo !'; return ok(true); }
    tries++; sfx.bad(); gsap.fromTo(input, { x: -8 }, { x: 0, duration: 0.4, ease: 'elastic.out(2,0.3)' });
    if (tries >= 2) { fb.textContent = `La réponse était : ${ex.accept[0]}`; ok(false); } else fb.textContent = 'Pas tout à fait… essaie encore !';
  };
  ui.stage.append(h('form', { class: 'form', onsubmit: (e: Event) => { e.preventDefault(); submit(); } }, input, btn('Valider', 'indigo', submit)), fb);
  input.focus();
}

function match(ex: MatchEx, done: Done) {
  const r = rng(ex.pairs.length * 31 + ex.pairs[0].l.length);
  const left = shuffle(ex.pairs, r), right = shuffle(ex.pairs, r);
  const wrong = new Set<string>(); let selected: HTMLButtonElement | null = null, selPair: MatchEx['pairs'][0] | null = null, left_n = ex.pairs.length;
  void say(ex.prompt, 18);
  const mk = (txt: string, side: 'l' | 'r', pair: MatchEx['pairs'][0]) => {
    const b = h('button', { type: 'button', class: 'btn indigo matchbtn', onclick: () => {
      sfx.click();
      if (side === 'l') { selected?.classList.remove('sel'); selected = b as HTMLButtonElement; selPair = pair; b.classList.add('sel'); return; }
      if (!selected || !selPair) return;
      if (selPair === pair) { const a = selected; a.classList.add('ok'); b.classList.add('ok'); a.disabled = true; (b as HTMLButtonElement).disabled = true; selected = null; selPair = null; sfx.good();
        if (--left_n === 0) done({ ok: wrong.size === 0, outs: ex.pairs.map(p => ({ concept: p.concept, type: 'match', ok: !wrong.has(p.concept) })) }); }
      else { wrong.add(selPair.concept); sfx.bad(); gsap.fromTo([selected, b], { x: -6 }, { x: 0, duration: 0.35, ease: 'elastic.out(2,0.3)' }); }
    } }, h('span', {}, txt));
    return b;
  };
  ui.stage.append(h('div', { class: 'matchgrid' }, h('div', {}, left.map(p => mk(p.l, 'l', p))), h('div', {}, right.map(p => mk(p.r, 'r', p)))));
}

// ── Résultat ─────────────────────────────────────────────────────────────────
async function finish(l: Learning, key: string | null, outcomes: Outcome[], correct: number, total: number) {
  void show(() => { ui.stage.append(h('p', { class: 'hint' }, 'Enregistrement de ta leçon…')); }, { compact: true });
  sfx.done();
  let res = { starEarned: false, starError: false, streak: store.session!.stats.streak, stars: store.session!.stats.stars };
  try { res = await completeLesson(l.id, key, outcomes, correct, total); } catch { toast('Sauvegarde impossible : vérifie ta connexion.'); }
  const pct = total ? Math.round((correct / total) * 100) : 0;
  void show(() => {
    const burst = h('div', { class: 'burst' }, h('span', { html: res.starEarned ? starIcon('big') : checkIcon() }));
    ui.stage.append(burst,
      h('h2', { class: 'center' }, key ? 'Leçon terminée !' : 'Révision terminée !'),
      h('p', { class: 'center' }, `${correct} réussite${correct > 1 ? 's' : ''} du premier coup sur ${total} (${pct} %)`),
      res.starEarned ? h('p', { class: 'center gain' }, h('span', { html: flameIcon('ico') }), ` Série de ${res.streak} jour${res.streak > 1 ? 's' : ''} · +1 étoile !`)
        : res.starError ? h('p', { class: 'err center' }, 'Étoile non attribuée : vérifie la date et l’heure de ton appareil.')
        : h('p', { class: 'center hint' }, 'Tu as déjà gagné ton étoile aujourd’hui : une seule par jour !'),
      btn('Continuer', 'indigo', back));
    if (res.starEarned) { gsap.from(burst, { scale: 0, rotation: -200, duration: 0.8, ease: 'back.out(1.8)' }); sfx.star(); window.setTimeout(() => { refreshTop('star'); refreshTop('flame'); sfx.flame(); }, 700); }
    else refreshTop();
  }, { compact: false });
  void say(res.starEarned ? 'Bravo ! Une étoile de plus et ta flamme grandit !' : pct >= 70 ? 'Très bien joué !' : 'Continue, tu progresses !');
  ui.mascot.cheer();
}
