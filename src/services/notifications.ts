import { deleteDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { getMessaging, getToken, deleteToken, onMessage } from 'firebase/messaging';
import { fb } from '../core/firebase';
import { publicFirebaseConfig, vapidKey } from '../core/config';
import { savePrefs } from './profile';
import { store } from './store';

export const notificationsSupported = () => 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window;

/** Le service worker reçoit la configuration PUBLIQUE dans son adresse (il n'a pas accès aux variables Vite). */
async function register() {
  const q = encodeURIComponent(JSON.stringify(publicFirebaseConfig));
  return navigator.serviceWorker.register(`/firebase-messaging-sw.js?c=${q}`);
}

/** Active les notifications : autorisation → enregistrement de l'appareil → token FCM enregistré pour l'utilisateur. */
export async function enableNotifications(): Promise<'ok' | 'denied' | 'unsupported' | 'novapid'> {
  if (!notificationsSupported()) return 'unsupported';
  if (!vapidKey) return 'novapid';
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') return 'denied';
  const { app, db } = fb(); const s = store.session!;
  const reg = await register();
  const messaging = getMessaging(app);
  const token = await getToken(messaging, { vapidKey, serviceWorkerRegistration: reg });
  if (!token) return 'denied';
  await setDoc(doc(db, 'users', s.uid, 'tokens', token.slice(-40)), { token, at: serverTimestamp(), ua: navigator.userAgent.slice(0, 120) });
  localStorage.setItem('qfire:fcm', token.slice(-40));
  s.prefs = { ...s.prefs, notif: true }; await savePrefs(s.uid, s.prefs);
  onMessage(messaging, p => { if (p.notification) new Notification(p.notification.title ?? 'Quiznigme Fire 🔥', { body: p.notification.body, icon: '/favicon.png' }); });
  return 'ok';
}

export async function disableNotifications() {
  const { app, db } = fb(); const s = store.session!;
  try { await deleteToken(getMessaging(app)); } catch { /* ignoré */ }
  const id = localStorage.getItem('qfire:fcm'); if (id) { await deleteDoc(doc(db, 'users', s.uid, 'tokens', id)).catch(() => undefined); localStorage.removeItem('qfire:fcm'); }
  s.prefs = { ...s.prefs, notif: false }; await savePrefs(s.uid, s.prefs);
}
