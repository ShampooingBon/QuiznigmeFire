import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { firebaseConfigured, publicFirebaseConfig } from './config';

let app: FirebaseApp | undefined; let auth: Auth | undefined; let db: Firestore | undefined;

/** Initialise Firebase une seule fois. Lance « FIREBASE_NOT_CONFIGURED » si la configuration publique est absente. */
export function fb(): { app: FirebaseApp; auth: Auth; db: Firestore } {
  if (!firebaseConfigured) throw new Error('FIREBASE_NOT_CONFIGURED');
  if (!app) {
    app = initializeApp(publicFirebaseConfig as Record<string, string>);
    auth = getAuth(app); db = getFirestore(app);
  }
  return { app, auth: auth!, db: db! };
}
