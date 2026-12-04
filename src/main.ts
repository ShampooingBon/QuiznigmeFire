import '@fontsource/fredoka/400.css';
import '@fontsource/fredoka/600.css';
import './style.css';
import { Mascot, type MascotSeason } from './mascot';

const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <header class="topbar">
    <div class="brand"><span class="brand-mark">🔥</span><span>Quiznigme <b>Fire</b></span></div>
    <div class="top-actions">
      <button class="icon-button" id="sound" aria-label="Activer ou couper le son">🔊</button>
      <button class="icon-button" id="menu" aria-label="Ouvrir le menu">⋮</button>
    </div>
    <nav id="menu-panel" class="menu-panel" hidden>
      <button id="library">📚 Bibliothèque +</button>
      <button id="updates">📝 Notes de mise à jour</button>
      <button id="scores">🏆 Partager mes scores</button>
    </nav>
  </header>
  <main>
    <section class="hero">
      <div class="mascot-wrap" id="mascot"></div>
      <div class="intro">
        <p class="eyebrow">APPRENDS UN PEU CHAQUE JOUR</p>
        <h1>Chaque jour, une nouvelle <span>étincelle.</span></h1>
        <p class="lead" id="speech">Bienvenue sur Quiznigme Fire ! Choisis un apprentissage et progresse à ton rythme.</p>
        <div class="streak-row">
          <div class="stat"><strong>🔥 0</strong><small>Flammes</small></div>
          <div class="stat"><strong>⭐ 0</strong><small>Étoiles aujourd'hui</small></div>
        </div>
      </div>
    </section>
    <section class="courses">
      <div class="section-heading"><div><p class="eyebrow">TON ESPACE</p><h2>Mes apprentissages</h2></div><button class="library-cta" id="library-main">＋ Bibliothèque</button></div>
      <div class="course-grid">
        <article class="course-card"><span class="course-icon">🇬🇧</span><div><h3>Anglais britannique</h3><p>Reprendre l'apprentissage</p></div><span class="arrow">›</span></article>
        <article class="course-card"><span class="course-icon">➕</span><div><h3>Mathématiques</h3><p>Découvrir les notions</p></div><span class="arrow">›</span></article>
      </div>
      <p class="demo-note">Aperçu de l'interface : les comptes, les parcours pédagogiques et la synchronisation Firebase seront raccordés dans les prochaines étapes.</p>
    </section>
    <section class="season-switch">
      <span>Prévisualiser la mascotte :</span>
      <button data-season="normal" class="season-btn active">Normale</button>
      <button data-season="noel" class="season-btn">Noël</button>
    </section>
  </main>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
`;

let season: MascotSeason = 'normal';
const mascotRoot = document.querySelector<HTMLElement>('#mascot')!;
let mascot = new Mascot(mascotRoot, season);
const speech = document.querySelector<HTMLElement>('#speech')!;
void mascot.speak('Bienvenue sur Quiznigme Fire ! Apprends progressivement, découvre de nouveaux mots et fais grandir ta flamme.', speech, 34);

const toast = (message: string) => {
  const el = document.querySelector<HTMLElement>('#toast')!;
  el.textContent = message;
  el.classList.add('visible');
  window.setTimeout(() => el.classList.remove('visible'), 2600);
};

document.querySelector<HTMLButtonElement>('#sound')!.addEventListener('click', e => {
  const button = e.currentTarget as HTMLButtonElement;
  button.textContent = button.textContent === '🔊' ? '🔇' : '🔊';
  toast(button.textContent === '🔇' ? 'Son désactivé' : 'Son activé');
});
const menu = document.querySelector<HTMLElement>('#menu-panel')!;
document.querySelector<HTMLButtonElement>('#menu')!.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
});
document.addEventListener('click', e => {
  if (!(e.target as HTMLElement).closest('.topbar')) menu.hidden = true;
});
for (const id of ['library', 'library-main', 'updates', 'scores']) {
  document.getElementById(id)!.addEventListener('click', () => {
    const messages: Record<string, string> = {
      library: 'La bibliothèque complète sera connectée aux cours disponibles.',
      'library-main': 'La bibliothèque complète sera connectée aux cours disponibles.',
      updates: 'Pas encore disponible — aucune mise à jour publiée pour le moment.',
      scores: 'Le partage des scores sera activé avec les profils.'
    };
    toast(messages[id]);
    menu.hidden = true;
  });
}
document.querySelectorAll<HTMLButtonElement>('.season-btn').forEach(button => {
  button.addEventListener('click', () => {
    const next = button.dataset.season as MascotSeason;
    if (next === season) return;
    season = next;
    mascot.destroy();
    mascot = new Mascot(mascotRoot, season);
    document.querySelectorAll('.season-btn').forEach(b => b.classList.toggle('active', b === button));
  });
});
