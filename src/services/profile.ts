import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { fb } from '../core/firebase';
import type { Avatar, Prefs } from './store';

export const USERNAME_RE = /^[a-z0-9][a-z0-9_.-]{2,99}$/;
/** Clé du nom d'utilisateur : minuscules, sans « @ ». */
export const usernameKey = (raw: string) => raw.trim().replace(/^@+/, '').toLowerCase();
export const validUsername = (k: string) => USERNAME_RE.test(k);

/** Vérification en temps réel : true = libre, false = déjà pris. */
export async function usernameAvailable(key: string): Promise<boolean> {
  const { db } = fb();
  return !(await getDoc(doc(db, 'usernames', key))).exists();
}

/** Redimensionne une image importée (carré 160 px, JPEG léger) pour la stocker dans Firestore. */
export function imageToAvatar(file: File): Promise<Avatar> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const S = 160, c = document.createElement('canvas'); c.width = c.height = S;
      const g = c.getContext('2d')!, m = Math.min(img.width, img.height);
      g.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
      URL.revokeObjectURL(url); resolve({ kind: 'upload', data: c.toDataURL('image/jpeg', 0.82) });
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('IMAGE_INVALID')); };
    img.src = url;
  });
}

export async function updatePublicProfile(uid: string, p: { profileName: string; username: string; avatar: Avatar }) {
  const { db } = fb();
  await setDoc(doc(db, 'publicProfiles', uid), { profileName: p.profileName, username: p.username, avatar: p.avatar, updatedAt: serverTimestamp() });
}
export async function savePrefs(uid: string, prefs: Prefs) {
  const { db } = fb();
  await setDoc(doc(db, 'users', uid), { prefs }, { merge: true });
}
