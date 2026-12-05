import { h } from '../core/dom';
import { SUBJECT_ICONS, FLAGS, genericFlag } from '../core/icons';
import { dateFr } from '../core/date';
import { byId, lessonsOf } from '../content/catalog';
import type { Learning } from '../content/types';
import { PRESET_AVATARS, store } from '../services/store';
import { globalLevel, levelOf } from './home';
import { btn, pageHead, say, show, toast, ui } from './ui';

let backFn: () => void = () => undefined;
export const wireShare = (fn: () => void) => { backFn = fn; };

/** Données réelles de l'utilisateur : seuls SES apprentissages apparaissent, et les totaux sont calculés dessus. */
function summary() {
  const s = store.session!;
  const rows = s.selected.map(id => byId(id)).filter((l): l is Learning => !!l).map(l => {
    const ls = s.learnings[l.id]; return { l, level: levelOf(l, ls.done), stars: ls.stars, total: lessonsOf(l).length };
  });
  return { rows, got: rows.reduce((n, r) => n + r.stars, 0), max: rows.reduce((n, r) => n + r.total, 0), level: globalLevel(), starsAll: s.stats.stars };
}
const joinFr = (a: string[]) => a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}`;
export function shareText() {
  const d = summary();
  return `Moi, j’ai commencé Quiznigme Fire ! 🔥\n\nJ’ai déjà obtenu ${d.starsAll} étoile${d.starsAll > 1 ? 's' : ''} et j’apprends ${joinFr(d.rows.map(r => r.l.name)) || '…'}.\n\nJe suis actuellement au niveau ${d.level}.\n\nEt toi, tu commences quand ?`;
}

const loadImg = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('img')); i.src = src; });
const svgImg = (svg: string) => loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, hh: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, hh, r); };

/** Dessine l'image de partage (1080 px de large). */
export async function drawShareImage(): Promise<Blob> {
  const s = store.session!, d = summary(), W = 1080, ROW = 116, shown = d.rows.slice(0, 7), extra = d.rows.length - shown.length;
  const cardH = 330 + shown.length * ROW + (extra > 0 ? 70 : 0) + 150 + 130, H = 500 + cardH + 60;
  await document.fonts.load('600 40px Fredoka').catch(() => undefined);
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#e5322d'); bg.addColorStop(1, '#8f1511'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const logo = await loadImg(`${import.meta.env.BASE_URL}${ui.theme.logo}`);
  g.save(); rr(g, (W - 420) / 2, 40, 420, 420, 56); g.clip(); g.drawImage(logo, (W - 420) / 2, 40, 420, 420); g.restore();
  const y0 = 500; g.fillStyle = '#fff'; rr(g, 40, y0, W - 80, cardH, 48); g.fill();
  g.font = '600 56px Fredoka, sans-serif'; g.textBaseline = 'alphabetic';
  // avatar
  g.save(); g.beginPath(); g.arc(150, y0 + 120, 80, 0, Math.PI * 2); g.clip();
  if (s.avatar.kind === 'upload' && s.avatar.data) g.drawImage(await loadImg(s.avatar.data), 70, y0 + 40, 160, 160);
  else { const p = PRESET_AVATARS[s.avatar.id ?? 'chat'] ?? PRESET_AVATARS.chat; g.fillStyle = p.bg; g.fillRect(70, y0 + 40, 160, 160); g.font = '90px sans-serif'; g.textAlign = 'center'; g.fillText(p.emoji, 150, y0 + 150); g.textAlign = 'left'; }
  g.restore();
  g.fillStyle = '#2b2780'; g.font = '600 58px Fredoka, sans-serif'; g.fillText(s.profileName.slice(0, 22), 260, y0 + 100);
  g.fillStyle = '#4338ca'; g.font = '600 40px Fredoka, sans-serif'; g.fillText(s.username.slice(0, 30), 260, y0 + 150);
  g.fillStyle = '#6b69b8'; g.font = '400 32px Fredoka, sans-serif'; g.fillText(`Apprend depuis le ${dateFr(s.createdAt)}`, 260, y0 + 196);
  // niveau + étoiles
  g.fillStyle = '#4338ca'; rr(g, 70, y0 + 232, 250, 66, 33); g.fill(); g.fillStyle = '#fff'; g.font = '600 38px Fredoka, sans-serif'; g.fillText(`Niveau ${d.level}`, 98, y0 + 278);
  g.fillStyle = '#ffc533'; rr(g, 340, y0 + 232, 280, 66, 33); g.fill(); g.fillStyle = '#5a3b00'; g.fillText(`★ ${d.starsAll} étoile${d.starsAll > 1 ? 's' : ''}`, 368, y0 + 278);
  // apprentissages
  let y = y0 + 330;
  for (const r of shown) {
    g.fillStyle = '#eceeff'; rr(g, 70, y, W - 140, ROW - 14, 28); g.fill();
    const svg = r.l.kind === 'language' ? (FLAGS[r.l.flag ?? ''] ?? genericFlag(r.l.code ?? '??')) : SUBJECT_ICONS[r.l.icon ?? 'maths'];
    const im = await svgImg(svg), isFlag = r.l.kind === 'language', iw = isFlag ? 84 : 72, ih = isFlag ? 56 : 72;
    g.drawImage(im, 96, y + (ROW - 14 - ih) / 2, iw, ih);
    g.fillStyle = '#2b2780'; g.font = '600 40px Fredoka, sans-serif'; g.textAlign = 'left'; g.fillText(r.l.name, 206, y + 52);
    g.fillStyle = '#6b69b8'; g.font = '400 30px Fredoka, sans-serif'; g.fillText(`Niveau ${r.level}`, 206, y + 88);
    g.fillStyle = '#2b2780'; g.font = '600 42px Fredoka, sans-serif'; g.textAlign = 'right'; g.fillText(`${r.stars} / ${r.total} ★`, W - 100, y + 66); g.textAlign = 'left';
    y += ROW;
  }
  if (extra > 0) { g.fillStyle = '#6b69b8'; g.font = '600 34px Fredoka, sans-serif'; g.fillText(`+ ${extra} autre${extra > 1 ? 's' : ''} apprentissage${extra > 1 ? 's' : ''}`, 80, y + 44); y += 70; }
  // totaux calculés sur les apprentissages choisis
  g.fillStyle = '#e5322d'; rr(g, 70, y + 10, W - 140, 110, 32); g.fill();
  g.fillStyle = '#fff'; g.font = '600 44px Fredoka, sans-serif'; g.textAlign = 'left'; g.fillText('Total', 106, y + 80);
  g.textAlign = 'right'; g.fillText(`${d.got} / ${d.max} ★`, W - 106, y + 80); g.textAlign = 'center';
  g.fillStyle = '#e5322d'; g.font = '600 46px Fredoka, sans-serif'; g.fillText('Et toi, tu commences quand ? 🔥', W / 2, y + 190);
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('blob'))), 'image/png'));
}

/** « Partager mes scores » : générer l'image, la partager, l'enregistrer. */
export function shareScreen() {
  void show(() => {
    let blob: Blob | null = null; let url = '';
    const out = h('div', { class: 'shareout' }); const text = h('pre', { class: 'sharetext' }, shareText());
    const act = h('div', { class: 'shareacts' });
    const gen = btn('Générer l’image', 'indigo', async () => {
      (gen as HTMLButtonElement).disabled = true;
      try {
        blob = await drawShareImage(); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob);
        out.innerHTML = ''; out.append(h('img', { src: url, alt: 'Image de partage de mes scores Quiznigme Fire' }));
        act.innerHTML = ''; act.append(btn('Partager', 'indigo', share), btn('Enregistrer sur l’appareil', 'green', save));
      } catch { toast('Impossible de générer l’image.'); }
      (gen as HTMLButtonElement).disabled = false;
    });
    const file = () => new File([blob!], 'quiznigme-fire.png', { type: 'image/png' });
    const share = async () => {
      if (!blob) return;
      const data = { files: [file()], text: shareText(), title: 'Quiznigme Fire' };
      try { if (navigator.canShare?.(data)) await navigator.share(data); else if (navigator.share) await navigator.share({ text: shareText(), title: 'Quiznigme Fire' }); else { await navigator.clipboard.writeText(shareText()); toast('Texte copié : enregistre l’image puis colle-le dans ton message.'); } }
      catch { /* partage annulé */ }
    };
    const save = () => { const a = h('a', { href: url, download: 'quiznigme-fire.png' }); document.body.append(a); a.click(); a.remove(); };
    ui.stage.append(pageHead('Partager mes scores', backFn), text, gen, out, act);
  });
  void say('Génère ton image pour montrer tes progrès à tes amis !');
}
