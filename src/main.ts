import '@fontsource/fredoka/400.css';
import '@fontsource/fredoka/600.css';
import './style.css';
import gsap from 'gsap';
import { $ } from './core/dom';
import { currentTheme } from './core/seasons';
import { setMuted, sfx, sound } from './core/audio';
import { dotsIcon, soundIcon } from './core/icons';
import { firebaseConfigured } from './core/config';
import { onAuth, loadSession, signOutUser } from './services/auth';
import { store } from './services/store';
import { initUi, refreshTop, toast } from './screens/ui';
import { setHome, welcome } from './screens/account';
import { home, wireHome } from './screens/home';
import { openLesson, wireLesson } from './screens/lesson';
import { library, wireLibrary } from './screens/library';
import { profile, wireProfile } from './screens/profile';
import { releaseNotes, wireNotes } from './screens/releasenotes';
import { shareScreen, wireShare } from './screens/share';
import { closeMenu, openMenu } from './screens/menu';
import type { User } from 'firebase/auth';

const theme = currentTheme();
const LOGO = `${import.meta.env.BASE_URL}${theme.logo}`;
document.documentElement.dataset.season = theme.season;
document.querySelector<HTMLLinkElement>('link[rel=icon]')?.setAttribute('href', LOGO);
const app = $('app');
app.innerHTML = `
<div id="splash"><img src="${LOGO}" alt="Quiznigme Fire" /><button class="btn indigo" id="go">Jouer</button></div>
<header id="top" hidden><div id="counters"></div><div id="topbtns"><button id="mute" class="iconbtn" aria-label="Activer ou couper le son"></button><button id="dots" class="iconbtn" aria-label="Menu" aria-haspopup="menu" hidden></button></div></header>
<main id="game" hidden><div id="cat"></div><p id="bubble" aria-live="polite"></p><p id="bar"></p><section id="stage"></section></main>`;
initUi(theme);

// ── Barre supérieure : son (réglage conservé) et menu ────────────────────────
const mute = $('mute'), dots = $('dots');
const drawMute = () => { mute.innerHTML = soundIcon(!sound.muted); };
mute.onclick = () => { setMuted(!sound.muted); drawMute(); if (!sound.muted) sfx.click(); };
drawMute(); dots.innerHTML = dotsIcon();
const chrome = () => { dots.hidden = !store.session; };

const goHome = () => { closeMenu(); chrome(); refreshTop(); home(true); };
const logout = async () => { try { await signOutUser(); } catch { /* ignoré */ } store.session = null; chrome(); refreshTop(); welcome(false); };
setHome(goHome); wireHome(() => library(), openLesson); wireLesson(() => home(false)); wireLibrary(() => home(false));
wireProfile(() => home(false), () => { void logout(); }); wireNotes(() => home(false)); wireShare(() => home(false));
dots.onclick = () => { sfx.click(); openMenu({ notes: releaseNotes, library: () => library(), profile, share: shareScreen, logout: () => { void logout(); } }); };

// ── Démarrage : on attend de savoir si une session existe déjà (même compte sur tous les appareils) ─
const authReady = new Promise<User | null>(res => { if (!firebaseConfigured) res(null); else onAuth(u => res(u)); });
$('go').onclick = async () => {
  sfx.click();
  await gsap.to('#splash', { opacity: 0, duration: 0.4 });
  $('splash').hidden = true; $('game').hidden = false; $('top').hidden = false;
  gsap.from('#game', { opacity: 0, duration: 0.4 });
  const user = await authReady;
  if (user) { try { await loadSession(user.uid); return goHome(); } catch { toast('Connexion impossible : vérifie ta connexion internet.'); } }
  welcome(true);
};
