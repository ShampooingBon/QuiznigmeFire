// Envoi des rappels quotidiens — SQUELETTE côté serveur (GitHub Actions).
// Titre : « Quiznigme Fire 🔥 »
// Message : « Ne laisse pas tes Fire s'éteindre ! 🔥 C'est l'heure de ta leçon du jour. »
//
// Les quatre secrets arrivent par variables d'environnement (jamais dans le navigateur ni dans Firestore).
const names = ['FIREBASE_URL', 'FIREBASE_ID', 'FIREBASE_PASSWORD', 'FIREBASE_EMAIL'];
const missing = names.filter((n) => !process.env[n]);
if (missing.length) {
  console.error(`Secrets GitHub manquants : ${missing.join(', ')}`);
  process.exit(1);
}
// À COMPLÉTER une fois décidé ce que contiennent FIREBASE_URL et FIREBASE_ID, et comment envoyer :
// l'API FCM v1 exige un jeton OAuth issu d'un COMPTE DE SERVICE ; un e-mail et un mot de passe ne suffisent pas
// pour envoyer des notifications. Voir README > « Notifications : ce qui reste à décider ».
console.log('Secrets présents. Envoi FCM non encore implémenté : voir le README.');
