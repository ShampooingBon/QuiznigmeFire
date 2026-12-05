/** Configuration centralisée.
 *  1) Valeurs PUBLIQUES du SDK Web Firebase : variables Vite « VITE_FIREBASE_* » (voir .env.example).
 *  2) Les quatre secrets GitHub (FIREBASE_URL, FIREBASE_ID, FIREBASE_PASSWORD, FIREBASE_EMAIL)
 *     ne sont JAMAIS lus ici : ils ne servent que côté serveur / GitHub Actions (voir README). */
const e = import.meta.env;
export const publicFirebaseConfig = {
  apiKey: e.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: e.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: e.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: e.VITE_FIREBASE_APP_ID as string | undefined,
  messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
};
export const vapidKey = e.VITE_FIREBASE_VAPID_KEY as string | undefined;
export const firebaseConfigured = Boolean(
  publicFirebaseConfig.apiKey && publicFirebaseConfig.authDomain && publicFirebaseConfig.projectId && publicFirebaseConfig.appId);
