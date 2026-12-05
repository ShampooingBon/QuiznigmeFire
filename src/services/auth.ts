import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, serverTimestamp, writeBatch } from 'firebase/firestore';
import { fb } from '../core/firebase';
import { todayId } from '../core/date';
import { store, type Avatar, type LearningState, type Session, type Stats } from './store';

export interface SignUpData { email: string; password: string; username: string; profileName: string; avatar: Avatar; picks: string[] }

/** Messages volontairement génériques : on ne révèle jamais si une adresse e-mail possède déjà un compte. */
export function authMessage(e: unknown): string {
  const code = (e as { code?: string; message?: string })?.code ?? (e as Error)?.message ?? '';
  if (code === 'USERNAME_TAKEN') return 'Ce nom d’utilisateur est déjà pris.';
  if (code === 'FIREBASE_NOT_CONFIGURED') return 'Firebase n’est pas encore configuré (voir le README).';
  if (code.includes('weak-password')) return 'Mot de passe trop court : 6 caractères minimum.';
  if (code.includes('invalid-email')) return 'Adresse e-mail invalide.';
  if (code.includes('network')) return 'Connexion impossible. Vérifie ta connexion internet.';
  if (code.includes('too-many-requests')) return 'Trop de tentatives. Réessaie dans quelques minutes.';
  if (code.includes('email-already-in-use')) return 'Impossible de créer le compte avec ces informations. Si tu as déjà un compte, connecte-toi ou réinitialise ton mot de passe.';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) return 'E-mail ou mot de passe incorrect.';
  return 'Une erreur est survenue. Réessaie.';
}

/** Création du compte : identifiants dans Firebase Authentication (jamais dans Firestore), puis profil,
 *  réservation du nom d'utilisateur et statistiques écrits ensemble, de façon atomique. */
export async function signUp(d: SignUpData): Promise<void> {
  const { auth, db } = fb();
  const cred = await createUserWithEmailAndPassword(auth, d.email.trim(), d.password);
  const uid = cred.user.uid, key = d.username;
  try {
    const b = writeBatch(db);
    b.set(doc(db, 'usernames', key), { uid, at: serverTimestamp() }); // refusé par les règles si le nom existe déjà
    b.set(doc(db, 'publicProfiles', uid), { profileName: d.profileName, username: '@' + key, avatar: d.avatar, updatedAt: serverTimestamp() });
    b.set(doc(db, 'users', uid), { username: '@' + key, createdAt: serverTimestamp(), selected: [], prefs: { notif: false, hour: 18 } });
    b.set(doc(db, 'users', uid, 'meta', 'stats'), { stars: 0, streak: 0, best: 0, lastDay: '' });
    await b.commit();
  } catch (e) {
    await cred.user.delete().catch(() => undefined); // pas de compte à moitié créé
    const code = (e as { code?: string }).code ?? '';
    throw new Error(code.includes('permission-denied') ? 'USERNAME_TAKEN' : code || 'ERROR');
  }
}

export const signIn = (email: string, password: string) => signInWithEmailAndPassword(fb().auth, email.trim(), password);
export const signOutUser = () => signOut(fb().auth);
export async function resetPassword(email: string) { try { await sendPasswordResetEmail(fb().auth, email.trim()); } catch { /* réponse identique dans tous les cas */ } }
export const onAuth = (cb: (u: User | null) => void) => onAuthStateChanged(fb().auth, cb);

/** Convertit un horodatage Firestore (Timestamp) en millisecondes. */
const ms = (t: unknown): number => (t as { toMillis?: () => number } | undefined)?.toMillis?.() ?? Date.now();

/** Charge toutes les données de l'utilisateur : le même compte et les mêmes données sur tous les appareils. */
export async function loadSession(uid: string): Promise<Session> {
  const { db } = fb();
  const [u, pub, st, ls, day] = await Promise.all([
    getDoc(doc(db, 'users', uid)), getDoc(doc(db, 'publicProfiles', uid)), getDoc(doc(db, 'users', uid, 'meta', 'stats')),
    getDocs(collection(db, 'users', uid, 'learnings')), getDoc(doc(db, 'users', uid, 'days', todayId())),
  ]);
  const ud = u.data() ?? {}, pd = pub.data() ?? {};
  const learnings: Record<string, LearningState> = {};
  ls.forEach((x: { id: string; data: () => Record<string, any> }) => { const v = x.data(); learnings[x.id] = { id: x.id, section: v.section, startedAt: ms(v.startedAt), done: v.done ?? {}, concepts: v.concepts ?? {}, weak: v.weak ?? {}, stars: v.stars ?? 0 }; });
  const selected: string[] = (ud.selected ?? []).filter((id: string) => learnings[id]);
  const s = (st.data() ?? { stars: 0, streak: 0, best: 0, lastDay: '' }) as Stats;
  const session: Session = {
    uid, username: pd.username ?? ud.username ?? '', profileName: pd.profileName ?? '', avatar: pd.avatar ?? { kind: 'preset', id: 'chat' },
    createdAt: ms(ud.createdAt), selected, stats: s, learnings, prefs: ud.prefs ?? { notif: false, hour: 18 },
    current: selected[0] ?? null, starToday: day.exists(),
  };
  store.session = session; return session;
}
