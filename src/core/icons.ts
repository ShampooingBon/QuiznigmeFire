const NS = 'xmlns="http://www.w3.org/2000/svg"';
const svg = (vb: string, body: string, cls = '') => `<svg ${NS} viewBox="${vb}" class="${cls}" aria-hidden="true">${body}</svg>`;

// ── Pictogrammes d'interface ────────────────────────────────────────────────
export const flameIcon = (cls = '') => svg('0 0 32 40',
  `<path d="M16 2c1 7 9 11 9 21a9 9 0 0 1-18 0c0-4 2-6 3-8 1 3 3 4 4 4-2-6 0-12 2-17z" fill="#e5322d"/><path d="M16 18c1 4 5 6 5 10a5 5 0 0 1-10 0c0-3 3-4 3-7 1 1 2 1 2-3z" fill="#ffc533"/>`, cls);
export const starIcon = (cls = '') => svg('0 0 40 40',
  `<path d="M20 3l5.2 11 12 1.6-8.8 8.3 2.2 11.9L20 29.9 9.4 35.8l2.2-11.9L2.8 15.6l12-1.6z" fill="#ffc533" stroke="#e59b00" stroke-width="2" stroke-linejoin="round"/>`, cls);
export const plusIcon = (cls = '') => svg('0 0 24 24', `<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>`, cls);
export const checkIcon = (cls = '') => svg('0 0 24 24', `<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`, cls);
export const crossIcon = (cls = '') => svg('0 0 24 24', `<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>`, cls);
export const lockIcon = (cls = '') => svg('0 0 24 24', `<rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/>`, cls);
export const dotsIcon = (cls = '') => svg('0 0 24 24', `<circle cx="12" cy="4.5" r="2.4" fill="currentColor"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="12" cy="19.5" r="2.4" fill="currentColor"/>`, cls);
export const soundIcon = (on: boolean, cls = '') => svg('0 0 24 24',
  `<path d="M3 9.5h4l5-4.2v13.4l-5-4.2H3z" fill="currentColor"/>` + (on
    ? `<path d="M15.5 8.5a5 5 0 0 1 0 7M18.2 5.8a9 9 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`
    : `<path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`), cls);
export const bellIcon = (cls = '') => svg('0 0 24 24', `<path d="M12 3a6 6 0 0 0-6 6c0 5-2 6-2 7h16c0-1-2-2-2-7a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0" fill="currentColor"/>`, cls);
export const backIcon = (cls = '') => svg('0 0 24 24', `<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, cls);

// ── Matières ────────────────────────────────────────────────────────────────
const tile = (bg: string, body: string) => `<rect width="48" height="48" rx="12" fill="${bg}"/>${body}`;
export const SUBJECT_ICONS: Record<string, string> = {
  /** Mathématiques : un signe plus « + » */
  maths: svg('0 0 48 48', tile('#4338ca', `<path d="M24 11v26M11 24h26" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)),
  /** Français : un livre */
  livre: svg('0 0 48 48', tile('#2e9e5b', `<path d="M24 14c-4-3-9-3-13-2v23c4-1 9-1 13 2 4-3 9-3 13-2V12c-4-1-9-1-13 2z" fill="#fff"/><path d="M24 14v23" stroke="#2e9e5b" stroke-width="2.4"/><path d="M14 18h6M14 23h6M28 18h6M28 23h6" stroke="#9bd6b3" stroke-width="2" stroke-linecap="round"/>`)),
  /** Énigmes : un point d'interrogation « ? » */
  enigme: svg('0 0 48 48', tile('#f08a1c', `<path d="M17 18c0-4 3-7 7-7s7 3 7 7c0 3-2 4-4 6-2 1.5-3 3-3 5.5" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><circle cx="24" cy="38" r="3.4" fill="#fff"/>`)),
  /** Histoire : un temple grec antique (temple d'Athéna) */
  temple: svg('0 0 48 48', tile('#b8860b', `<path d="M24 8L6 19h36z" fill="#fff"/><rect x="8" y="20" width="32" height="3.4" fill="#fff"/><rect x="11" y="25" width="4.6" height="12" fill="#fff"/><rect x="19" y="25" width="4.6" height="12" fill="#fff"/><rect x="27" y="25" width="4.6" height="12" fill="#fff"/><rect x="35" y="25" width="3.6" height="12" fill="#fff"/><rect x="7" y="38" width="34" height="3" fill="#fff"/><circle cx="24" cy="15" r="2" fill="#b8860b"/>`)),
  /** Sport : un ballon de football */
  ballon: svg('0 0 48 48', tile('#2b8a3e', `<circle cx="24" cy="24" r="14" fill="#fff" stroke="#1d1b4a" stroke-width="1.8"/><path d="M24 17l6 4.4-2.3 7h-7.4l-2.3-7z" fill="#1d1b4a"/><path d="M24 17v-3M30 21.4l3-1M27.7 28.4l2 2.6M20.3 28.4l-2 2.6M18 21.4l-3-1" stroke="#1d1b4a" stroke-width="1.8" stroke-linecap="round"/>`)),
};

// ── Drapeaux (3:2) ──────────────────────────────────────────────────────────
const flag = (body: string) => svg('0 0 60 40', `<defs><clipPath id="fc"><rect width="60" height="40" rx="5"/></clipPath></defs><g clip-path="url(#fc)">${body}</g><rect width="60" height="40" rx="5" fill="none" stroke="#0003"/>`);
const bars = (cols: string[], vertical: boolean) => cols.map((c, i) => vertical
  ? `<rect x="${(60 / cols.length) * i}" width="${60 / cols.length + 0.4}" height="40" fill="${c}"/>`
  : `<rect y="${(40 / cols.length) * i}" width="60" height="${40 / cols.length + 0.4}" fill="${c}"/>`).join('');
const usStripes = Array.from({ length: 13 }, (_, i) => `<rect y="${i * 40 / 13}" width="60" height="${40 / 13 + 0.3}" fill="${i % 2 ? '#fff' : '#b22234'}"/>`).join('');
const usStars = Array.from({ length: 12 }, (_, i) => `<circle cx="${4 + (i % 4) * 5.2}" cy="${4 + Math.floor(i / 4) * 5.4}" r="1" fill="#fff"/>`).join('');
const grStripes = Array.from({ length: 9 }, (_, i) => `<rect y="${i * 40 / 9}" width="60" height="${40 / 9 + 0.3}" fill="${i % 2 ? '#fff' : '#0d5eaf'}"/>`).join('');
export const FLAGS: Record<string, string> = {
  /** Français : drapeau de la France */
  fr: flag(bars(['#0055a4', '#fff', '#ef4135'], true)),
  /** Anglais britannique : drapeau du Royaume-Uni */
  gb: flag(`<rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="2.6"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="8"/>`),
  /** Anglais américain : drapeau des États-Unis */
  us: flag(`${usStripes}<rect width="26" height="21.5" fill="#3c3b6e"/>${usStars}`),
  de: flag(bars(['#000', '#dd0000', '#ffce00'], false)),
  es: flag(`<rect width="60" height="40" fill="#c60b1e"/><rect y="10" width="60" height="20" fill="#ffc400"/>`),
  gr: flag(`${grStripes}<rect width="22" height="22.2" fill="#0d5eaf"/><path d="M11 0v22.2M0 11.1h22" stroke="#fff" stroke-width="4.4"/>`),
  it: flag(bars(['#009246', '#fff', '#ce2b37'], true)),
  ru: flag(bars(['#fff', '#0039a6', '#d52b1e'], false)),
  nl: flag(bars(['#ae1c28', '#fff', '#21468b'], false)),
  pl: flag(bars(['#fff', '#dc143c'], false)),
  jp: flag(`<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="11" fill="#bc002d"/>`),
  cn: flag(`<rect width="60" height="40" fill="#de2910"/><path d="M12 6l2.4 7.2h7.6l-6.1 4.5 2.3 7.2-6.2-4.4-6.2 4.4 2.3-7.2-6.1-4.5h7.6z" fill="#ffde00"/>`),
};
/** Drapeau générique (pastille avec le code de la langue) pour les langues à venir. */
export const genericFlag = (code: string) => svg('0 0 60 40', `<rect width="60" height="40" rx="5" fill="#6b69b8"/><text x="30" y="27" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="18" fill="#fff">${code}</text>`);
