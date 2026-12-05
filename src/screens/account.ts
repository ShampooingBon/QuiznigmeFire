import { h } from '../core/dom';
import { checkIcon, crossIcon } from '../core/icons';
import { sfx } from '../core/audio';
import { firebaseConfigured } from '../core/config';
import { LANGUAGES, SUBJECTS } from '../content/catalog';
import type { Learning } from '../content/types';
import { PRESET_AVATARS, type Avatar } from '../services/store';
import { authMessage, loadSession, resetPassword, signIn, signUp } from '../services/auth';
import { addLearning } from '../services/progress';
import { imageToAvatar, usernameAvailable, usernameKey, validUsername } from '../services/profile';
import { avatarEl, backBtn, btn, learningIcon, say, show, toast, ui } from './ui';

let goHome: () => void = () => undefined;
export const setHome = (fn: () => void) => { goHome = fn; };

/** Écran d'accueil : créer un compte ou se connecter. */
export function welcome(first = true) {
  void show(() => {
    if (!firebaseConfigured) ui_note();
    ui.stage.append(btn('Créer mon compte', 'indigo', () => signupStep(1)), btn('J’ai déjà un compte', 'indigo', login));
  });
  void say(first ? 'Bonjour et bienvenue sur Quiznigme Fire !' : 'Que souhaites-tu faire ?');
}
const ui_note = () => ui.stage.append(h('p', { class: 'notice' }, 'Firebase n’est pas encore configuré : renseigne les variables VITE_FIREBASE_* (voir le README) pour activer les comptes.'));

const field = (label: string, input: HTMLElement) => h('label', { class: 'field' }, h('span', {}, label), input);
const errBox = () => h('p', { class: 'err', role: 'alert' });

// ── Connexion ────────────────────────────────────────────────────────────────
export function login() {
  const email = h('input', { class: 'input', type: 'email', autocomplete: 'email', placeholder: 'ton@email.fr' }) as HTMLInputElement;
  const pass = h('input', { class: 'input', type: 'password', autocomplete: 'current-password', placeholder: 'Mot de passe' }) as HTMLInputElement;
  const err = errBox();
  const go = btn('Se connecter', 'indigo', async () => {
    err.textContent = ''; go.disabled = true;
    try { await signIn(email.value, pass.value); await loadSession((await import('../core/firebase')).fb().auth.currentUser!.uid); goHome(); }
    catch (e) { err.textContent = authMessage(e); go.disabled = false; }
  });
  void show(() => ui.stage.append(h('form', { class: 'form', onsubmit: (e: Event) => { e.preventDefault(); go.click(); } },
    field('Adresse e-mail', email), field('Mot de passe', pass), err, go,
    h('button', { class: 'link', type: 'button', onclick: forgot }, 'Mot de passe oublié ?'), backBtn('← Retour', () => welcome(false)))));
  void say('Content de te revoir ! Connecte-toi pour retrouver ta progression.');
}

function forgot() {
  const email = h('input', { class: 'input', type: 'email', placeholder: 'ton@email.fr' }) as HTMLInputElement; const msg = h('p', { class: 'okmsg' });
  void show(() => ui.stage.append(h('div', { class: 'form' }, field('Adresse e-mail du compte', email), msg,
    btn('Envoyer le lien', 'indigo', async () => { await resetPassword(email.value); msg.textContent = 'Si un compte existe avec cette adresse, un e-mail de réinitialisation vient d’être envoyé.'; }),
    backBtn('← Retour', login))));
  void say('Pas de panique ! Je t’envoie un lien par e-mail.');
}

// ── Création de compte ───────────────────────────────────────────────────────
interface Draft { avatar: Avatar; username: string; profileName: string; email: string; password: string; picks: Set<string> }
const draft: Draft = { avatar: { kind: 'preset', id: 'chat' }, username: '', profileName: '', email: '', password: '', picks: new Set() };

function steps(n: number) { return h('div', { class: 'steps', 'aria-label': `Étape ${n} sur 4` }, [1, 2, 3, 4].map(i => h('i', { class: i <= n ? 'on' : '' }))); }

function signupStep(n: 1 | 2 | 3 | 4) {
  if (n === 1) stepAvatar(); else if (n === 2) stepNames(); else if (n === 3) stepCredentials(); else stepPicks();
}

function stepAvatar() {
  const preview = h('div', { class: 'preview' });
  const draw = () => { preview.innerHTML = ''; preview.append(avatarEl(draft.avatar, 110)); };
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async (e: Event) => {
    const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return;
    try { draft.avatar = await imageToAvatar(f); draw(); } catch { toast('Image illisible, essaie-en une autre.'); }
  } });
  const grid = h('div', { class: 'avgrid' }, Object.keys(PRESET_AVATARS).map(id =>
    h('button', { type: 'button', class: 'avbtn', 'aria-label': `Image ${id}`, onclick: () => { sfx.click(); draft.avatar = { kind: 'preset', id }; draw(); } }, avatarEl({ kind: 'preset', id }, 56))));
  draw();
  void show(() => ui.stage.append(steps(1), preview, grid, file,
    btn('Importer une image', 'ghost', () => (file as HTMLInputElement).click()),
    btn('Continuer', 'indigo', () => signupStep(2)), backBtn('← Retour', () => welcome(false))));
  void say('Choisis ton image de profil ! Tu pourras la changer plus tard.');
}

function stepNames() {
  const user = h('input', { class: 'input', maxlength: 100, autocomplete: 'off', autocapitalize: 'none', spellcheck: false, placeholder: 'ton-nom' }) as HTMLInputElement;
  user.value = draft.username;
  const status = h('p', { class: 'status', 'aria-live': 'polite' });
  const prof = h('input', { class: 'input', maxlength: 60, placeholder: 'Ton prénom ou pseudo' }) as HTMLInputElement; prof.value = draft.profileName;
  const next = btn('Continuer', 'indigo', () => { draft.username = usernameKey(user.value); draft.profileName = prof.value.trim(); signupStep(3); }) as HTMLButtonElement;
  let valid = false, ticket = 0, timer: number | undefined;
  const refresh = () => { next.disabled = !(valid && prof.value.trim().length > 0); };
  const set = (cls: string, icon: string, text: string) => { status.className = `status ${cls}`; status.innerHTML = icon; status.append(' ' + text); };
  const check = () => {
    // le « @ » est affiché automatiquement : on retire celui que l'utilisateur taperait quand même
    user.value = user.value.replace(/^@+/, '').replace(/\s/g, '');
    const key = usernameKey(user.value); valid = false; refresh(); clearTimeout(timer);
    if (!key) { status.className = 'status'; status.textContent = ''; return; }
    if (!validUsername(key)) { set('bad', crossIcon(), '3 caractères minimum : lettres, chiffres, « _ », « . » ou « - ».'); return; }
    set('wait', '', 'Vérification…'); const my = ++ticket;
    timer = window.setTimeout(async () => {
      try {
        const free = await usernameAvailable(key); if (my !== ticket) return;
        valid = free; free ? set('good', checkIcon(), 'Ce nom d’utilisateur est disponible.') : set('bad', crossIcon(), 'Ce nom d’utilisateur est déjà pris.');
      } catch { if (my === ticket) set('bad', crossIcon(), 'Vérification impossible pour le moment.'); }
      refresh();
    }, 350);
  };
  user.addEventListener('input', check); prof.addEventListener('input', refresh);
  void show(() => ui.stage.append(steps(2),
    field('Nom d’utilisateur (unique)', h('div', { class: 'atfield' }, h('span', { class: 'at' }, '@'), user)), status,
    field('Nom de profil (visible par les autres)', prof),
    next, backBtn('← Retour', () => signupStep(1))));
  if (user.value) check(); refresh();
  void say('Choisis ton nom d’utilisateur, puis le nom que les autres verront.');
}

function stepCredentials() {
  const email = h('input', { class: 'input', type: 'email', autocomplete: 'email', placeholder: 'ton@email.fr' }) as HTMLInputElement; email.value = draft.email;
  const pass = h('input', { class: 'input', type: 'password', autocomplete: 'new-password', placeholder: '6 caractères minimum' }) as HTMLInputElement; pass.value = draft.password;
  const err = errBox();
  void show(() => ui.stage.append(steps(3), field('Adresse e-mail', email), field('Mot de passe', pass),
    h('p', { class: 'hint' }, 'Ton e-mail sert à te connecter et à récupérer ton compte.'), err,
    btn('Continuer', 'indigo', () => {
      if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) { err.textContent = 'Adresse e-mail invalide.'; return; }
      if (pass.value.length < 6) { err.textContent = 'Mot de passe trop court : 6 caractères minimum.'; return; }
      draft.email = email.value.trim(); draft.password = pass.value; signupStep(4);
    }), backBtn('← Retour', () => signupStep(2))));
  void say('Dernière étape avant le choix de tes apprentissages !');
}

export function pickList(title: string, list: Learning[], chosen: Set<string>, onToggle: () => void) {
  return h('div', { class: 'picks' }, h('h3', {}, title), list.filter(l => !l.soon).map(l => {
    const b = h('button', { type: 'button', class: 'pick' + (chosen.has(l.id) ? ' on' : ''), onclick: () => {
      sfx.click(); chosen.has(l.id) ? chosen.delete(l.id) : chosen.add(l.id); b.classList.toggle('on'); onToggle(); } },
      learningIcon(l), h('span', { class: 'pname' }, l.name), h('span', { class: 'tick', html: checkIcon() }));
    return b;
  }));
}

function stepPicks() {
  const err = errBox(); const go = btn('Créer mon compte', 'indigo', async () => {
    err.textContent = ''; go.disabled = true;
    try {
      await signUp({ email: draft.email, password: draft.password, username: draft.username, profileName: draft.profileName, avatar: draft.avatar, picks: [] });
      const { fb } = await import('../core/firebase');
      await loadSession(fb().auth.currentUser!.uid);
      for (const id of draft.picks) await addLearning(id);
      draft.password = ''; goHome();
    } catch (e) {
      err.textContent = authMessage(e); go.disabled = false;
      if ((e as Error).message === 'USERNAME_TAKEN') signupStep(2);
    }
  }) as HTMLButtonElement;
  const refresh = () => { go.disabled = draft.picks.size === 0; };
  void show(() => ui.stage.append(steps(4), h('p', { class: 'hint' }, 'Tu pourras en ajouter d’autres à tout moment depuis la bibliothèque.'),
    pickList('Langues', LANGUAGES, draft.picks, refresh), pickList('Matières', SUBJECTS, draft.picks, refresh), err, go, backBtn('← Retour', () => signupStep(3))));
  refresh(); void say('Que veux-tu apprendre ? Choisis une ou plusieurs langues et matières.');
}
