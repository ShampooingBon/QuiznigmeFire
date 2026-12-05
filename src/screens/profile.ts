import { h } from '../core/dom';
import { sfx } from '../core/audio';
import { byId } from '../content/catalog';
import { dateFr } from '../core/date';
import { signOutUser } from '../services/auth';
import { disableNotifications, enableNotifications, notificationsSupported } from '../services/notifications';
import { imageToAvatar, savePrefs, updatePublicProfile } from '../services/profile';
import { PRESET_AVATARS, store } from '../services/store';
import { avatarEl, btn, learningIcon, pageHead, refreshTop, say, show, toast, ui } from './ui';
import { globalLevel, levelOf } from './home';

let backFn: () => void = () => undefined; let onLogout: () => void = () => undefined;
export const wireProfile = (back: () => void, logout: () => void) => { backFn = back; onLogout = logout; };

/** Profil, paramètres du compte et préférences de notifications. */
export function profile() {
  const s = store.session!;
  void show(() => {
    const preview = h('div', { class: 'preview' }, avatarEl(s.avatar, 96));
    const name = h('input', { class: 'input', maxlength: 60, value: s.profileName }) as HTMLInputElement;
    const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async (e: Event) => {
      const f = (e.target as HTMLInputElement).files?.[0]; if (!f) return;
      try { s.avatar = await imageToAvatar(f); preview.innerHTML = ''; preview.append(avatarEl(s.avatar, 96)); } catch { toast('Image illisible.'); } } });
    const presets = h('div', { class: 'avgrid' }, Object.keys(PRESET_AVATARS).map(id =>
      h('button', { type: 'button', class: 'avbtn', 'aria-label': `Image ${id}`, onclick: () => { sfx.click(); s.avatar = { kind: 'preset', id }; preview.innerHTML = ''; preview.append(avatarEl(s.avatar, 96)); } }, avatarEl({ kind: 'preset', id }, 48))));
    const save = btn('Enregistrer mon profil', 'indigo', async () => {
      try { s.profileName = name.value.trim() || s.profileName; await updatePublicProfile(s.uid, { profileName: s.profileName, username: s.username, avatar: s.avatar }); toast('Profil mis à jour ✔'); }
      catch { toast('Enregistrement impossible.'); }
    });
    // notifications (facultatives)
    const notifMsg = h('p', { class: 'hint' });
    const toggle = h('button', { type: 'button', class: 'switch' + (s.prefs.notif ? ' on' : ''), role: 'switch', 'aria-checked': String(s.prefs.notif), 'aria-label': 'Notifications quotidiennes', onclick: async () => {
      sfx.click();
      if (s.prefs.notif) { await disableNotifications(); } else {
        const r = await enableNotifications();
        notifMsg.textContent = r === 'denied' ? 'Notifications refusées : autorise-les dans les réglages du navigateur.' : r === 'unsupported' ? 'Ce navigateur ne gère pas les notifications.' : r === 'novapid' ? 'Clé de notifications absente (VITE_FIREBASE_VAPID_KEY).' : '';
      }
      toggle.classList.toggle('on', s.prefs.notif); toggle.setAttribute('aria-checked', String(s.prefs.notif));
    } });
    const hour = h('select', { class: 'input', 'aria-label': 'Heure du rappel', onchange: async (e: Event) => { s.prefs = { ...s.prefs, hour: Number((e.target as HTMLSelectElement).value) }; await savePrefs(s.uid, s.prefs); toast('Heure du rappel enregistrée'); } },
      Array.from({ length: 24 }, (_, i) => h('option', { value: i, selected: i === s.prefs.hour }, `${String(i).padStart(2, '0')} h`))) as HTMLSelectElement;
    ui.stage.append(pageHead('Mon profil', backFn), preview, presets, file, btn('Importer une image', 'ghost', () => (file as HTMLInputElement).click()),
      h('label', { class: 'field' }, h('span', {}, 'Nom de profil'), name),
      h('p', { class: 'hint' }, `${s.username} · inscrit depuis le ${dateFr(s.createdAt)} · niveau ${globalLevel()}`), save,
      h('h3', { class: 'section' }, 'Mes apprentissages'),
      h('div', { class: 'liblist' }, s.selected.map(id => byId(id)).filter(Boolean).map(l => h('div', { class: 'libitem' }, learningIcon(l!), h('span', { class: 'libname' }, `${l!.name}`), h('span', { class: 'soon' }, `Niv. ${levelOf(l!, s.learnings[l!.id].done)} · ${s.learnings[l!.id].stars} ★`)))),
      h('h3', { class: 'section' }, 'Notifications'),
      h('div', { class: 'setrow' }, h('span', {}, 'Rappel quotidien'), toggle),
      notificationsSupported() ? h('div', { class: 'setrow' }, h('span', {}, 'Heure du rappel'), hour) : h('p', { class: 'hint' }, 'Les notifications ne sont pas disponibles sur ce navigateur.'),
      notifMsg, btn('Se déconnecter', 'ghost', async () => { await signOutUser(); onLogout(); }));
  });
  void say('Voici ton profil. Tu peux changer ton image et ton nom de profil quand tu veux.');
  refreshTop();
}
