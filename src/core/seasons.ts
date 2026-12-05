export type Season = 'default' | 'halloween' | 'noel';

/** Calques d'animation d'une image de mascotte (coordonnées dans l'image du chat, après détourage). */
export interface Theme {
  season: Season;
  cat: string; logo: string; w: number; h: number;
  /** écart entre les deux yeux : sert à garder la même taille de tête pour les trois chats */
  sep: number;
  eyes: { cx: number; cy: number; rx: number; ry: number }[];
  lidColor: string; lidLine: string;
  /** s = échelle de la bouche (1 = taille du chat de Quiznigme classique) */
  mouth: { cx: number; cy: number; rx: number; ry: number; originY: number; fill: string; s: number };
}

const BASE = { lidColor: '#f4dba9', lidLine: '#4a2a15' };

// Calibré sur les images Fire détourées (public/cat*.png) — voir README, section « Mascotte ».
export const THEMES: Record<Season, Theme> = {
  default: {
    ...BASE, season: 'default', cat: 'cat.png', logo: 'logo.jpg', w: 667, h: 776, sep: 202,
    eyes: [{ cx: 145.5, cy: 261, rx: 54, ry: 49 }, { cx: 347.5, cy: 261, rx: 54, ry: 49 }],
    mouth: { cx: 248, cy: 402, rx: 56.6, ry: 38.3, originY: 375.7, fill: '#ffffff', s: 1.011 },
  },
  halloween: {
    ...BASE, season: 'halloween', cat: 'cat-halloween.png', logo: 'logo-halloween.jpg', w: 851, h: 924, sep: 184.5,
    eyes: [{ cx: 339, cy: 318, rx: 49.2, ry: 44.7 }, { cx: 523.5, cy: 318, rx: 49.7, ry: 44.7 }],
    mouth: { cx: 432.5, cy: 447, rx: 51.7, ry: 35.1, originY: 423.1, fill: '#ffffff', s: 0.923 },
  },
  noel: {
    ...BASE, season: 'noel', cat: 'cat-noel.png', logo: 'logo-noel.jpg', w: 811, h: 934, sep: 202.5,
    eyes: [{ cx: 289, cy: 297, rx: 53.6, ry: 49 }, { cx: 491.5, cy: 297, rx: 54.1, ry: 49 }],
    mouth: { cx: 391, cy: 438, rx: 56.7, ry: 38.4, originY: 411.7, fill: '#ffffff', s: 1.012 },
  },
};

/** Mêmes dates que Quiznigme classique.
 *  Halloween : du 1er octobre au 2 novembre · Noël : du 1er au 31 décembre. */
export function seasonFor(d: Date): Season {
  const m = d.getMonth(), day = d.getDate(); // m : 0 = janvier
  if (m === 9 || (m === 10 && day <= 2)) return 'halloween';
  if (m === 11) return 'noel';
  return 'default';
}

/** Thème du jour. Test : ajouter ?theme=halloween ou ?theme=noel dans l'adresse. */
export function currentTheme(): Theme {
  const forced = new URLSearchParams(location.search).get('theme') as Season | null;
  return THEMES[forced && forced in THEMES ? forced : seasonFor(new Date())];
}
