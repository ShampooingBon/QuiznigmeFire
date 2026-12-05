type Child = Node | string | number | null | undefined | false | Child[];
type Props = Record<string, unknown>;

/** Mini-constructeur DOM. Les textes passent toujours par textContent (jamais interprétés comme du HTML). */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...kids: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = String(v);
    else if (k === 'html') el.innerHTML = String(v); // réservé aux SVG internes de l'application
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  const add = (c: Child): void => {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(add);
    else el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  };
  kids.forEach(add);
  return el;
}
export const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
export const span = (html: string, cls = '') => h('span', { class: cls, html });
