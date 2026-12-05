# Quiznigme Fire 🔥 — version web

Application d'apprentissage progressif (inspirée de Duolingo), indépendante de Quiznigme classique dont elle reprend l'interface, la mascotte animée et le système de saisons.
Technologies : Vite + TypeScript + GSAP · Firebase Authentication · Cloud Firestore (Paris) · Firebase Cloud Messaging · hébergement Vercel.
La version PWA (application installable) viendra dans une 2ᵉ étape.

## 1. Démarrer en local
```bash
npm install            # génère aussi package-lock.json (Firebase n'était pas dans Quiznigme classique)
cp .env.example .env.local   # puis renseigner les valeurs PUBLIQUES (voir §3)
npm run dev            # test
npm run build          # compilation de production (tsc --noEmit + vite build) → dossier dist/
```
Tester les saisons : ajouter `?theme=halloween` ou `?theme=noel` à l'adresse.

## 2. Dépôt GitHub (indépendant)
Créer un **nouveau dépôt** « Quiznigme-Fire » et y pousser ce dossier. Le dépôt de Quiznigme classique n'est jamais touché.

## 3. Configuration Firebase — ce qui va où

### 3.a Valeurs publiques du SDK Web (variables Vercel / `.env.local`, PAS des secrets GitHub)
Console Firebase → ⚙ **Paramètres du projet** → onglet **Général** → **Vos applications** → application Web → *Configuration du SDK*.

| Variable | Où la trouver |
|---|---|
| `VITE_FIREBASE_API_KEY` | `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` |
| `VITE_FIREBASE_APP_ID` | `appId` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `VITE_FIREBASE_VAPID_KEY` | ⚙ Paramètres → **Cloud Messaging** → *Configuration Web* → **Certificats Web Push** → générer la paire de clés → clé publique |

Ces valeurs sont **publiques par nature** (visibles dans tout site Firebase) : la sécurité repose sur `firestore.rules`.
Sur Vercel : projet → *Settings* → *Environment Variables* → ajouter ces six variables (Production + Preview), puis redéployer.

### 3.b Les quatre secrets GitHub (exactement ces noms)
Dépôt → **Settings** → **Secrets and variables** → **Actions** → **New repository secret** → créer, un par un :

| Nom exact | Utilisation | Valeur |
|---|---|---|
| `FIREBASE_URL` | lu par `.github/workflows/notifications.yml` | **à confirmer** : je n'ai pas supposé son contenu |
| `FIREBASE_ID` | idem | **à confirmer** |
| `FIREBASE_PASSWORD` | idem — serveur uniquement | mot de passe du compte administrateur (créé dans Authentication → Utilisateurs → *Ajouter un utilisateur*) |
| `FIREBASE_EMAIL` | idem — serveur uniquement | e-mail de ce compte administrateur |

`FIREBASE_PASSWORD` et `FIREBASE_EMAIL` ne sont **jamais** lus par le code du navigateur (`src/core/config.ts` ne lit que les `VITE_FIREBASE_*`). Aucun identifiant administrateur n'est dans le code ni dans Firestore.
Syntaxe dans le workflow : `${{ secrets.FIREBASE_URL }}`, `${{ secrets.FIREBASE_ID }}`, `${{ secrets.FIREBASE_PASSWORD }}`, `${{ secrets.FIREBASE_EMAIL }}`.

### 3.c Réglages dans la console Firebase
1. **Authentication** → *Sign-in method* → activer **E-mail/Mot de passe**. *Settings* → *Domaines autorisés* → ajouter le domaine Vercel.
2. **Firestore** → *Règles* → coller le contenu de `firestore.rules` → *Publier*. Les tester dans le simulateur de règles avant la mise en production.
3. **Cloud Messaging** → générer la clé Web Push (voir `VITE_FIREBASE_VAPID_KEY`).

## 4. Données Firestore
```
usernames/{nom}                 { uid, at }                       réservation unique du @nom (lecture ciblée, création unique)
publicProfiles/{uid}            { profileName, username, avatar }  ce que voient les autres
users/{uid}                     { username, selected[], prefs }    privé
users/{uid}/meta/stats          { stars, streak, best, lastDay }   privé
users/{uid}/days/{AAAA-MM-JJ}   { learningId, at }                 verrou « une étoile par jour »
users/{uid}/learnings/{id}      { section, done, concepts, weak, stars }  une progression par apprentissage
users/{uid}/tokens/{id}         { token }                          jeton FCM de chaque appareil
sectionCounts/{id}              { A, B }                           répartition équilibrée des sections
```
Le mot de passe est uniquement dans Firebase Authentication. Seules les notions utiles sont conservées (boîte de révision, erreurs, échéance) — pas toutes les réponses.

## 5. Contenu pédagogique (séparé de l'interface : `src/content/`)
- `catalog.ts` : langues et matières (ajouter une ligne + un fichier de cours ; drapeau/icône dans `core/icons.ts`).
- `courses/*.ts` : unités → leçons → « Nouveaux mots » / notion → exercices.
- **Sections internes** (`ACTIVE_SECTIONS` dans `types.ts`, `A` et `B` aujourd'hui) : jamais affichées ; attribuées automatiquement et équitablement à la création du parcours, enregistrées dans Firestore. Pour en ajouter une : l'ajouter à `ACTIVE_SECTIONS` puis fournir ses variantes (`C: [...]`) dans les cours.
- Exercices : reconnaître, associer, traduire, compléter, écrire, appliquer une règle, résoudre un problème, **retrouver une notion** (révision).
- Révisions personnalisées : chaque leçon ajoute quelques exercices sur les notions fragiles ; le bouton « Révision » reprend celles dont l'échéance est atteinte. Une notion maîtrisée revient de plus en plus rarement (1, 2, 4, 7, 14 jours).

**Contenu fourni** : 7 langues (anglais britannique, anglais américain, allemand, espagnol, grec, italien, russe : 3 leçons chacune) et 5 matières (maths générées, français, énigmes, histoire, sport : 3 à 4 leçons). Les langues annoncées (portugais, néerlandais, japonais, coréen, chinois, arabe, turc, polonais) sont dans la bibliothèque avec « Bientôt » ; la liste est à comparer au catalogue Duolingo.

## 6. Mascotte
`public/cat*.png` sont les chats Fire dont le fond blanc a été retiré (dessin inchangé). Les yeux et la bouche sont calibrés dans `src/core/seasons.ts` ; l'animation (`src/core/mascot.ts`) est celle de Quiznigme classique, avec une mâchoire limitée à la zone de la bouche. Saisons : Halloween du 1er octobre au 2 novembre, Noël du 1er au 31 décembre (comme Quiznigme classique).

## 7. Notifications : ce qui reste à décider
Côté navigateur (fait) : autorisation, service worker, token FCM enregistré dans Firestore, préférences (activation + heure).
Côté serveur (à finaliser) : l'API FCM exige un jeton OAuth issu d'un **compte de service** ; un e-mail et un mot de passe ne suffisent pas pour envoyer. Options : (1) ajouter un 5ᵉ secret (clé du compte de service) — contraire à la règle des quatre secrets ; (2) un autre mécanisme à définir ensemble. `scripts/daily-notifications.mjs` n'est donc qu'un squelette qui vérifie les quatre secrets.

## 8. Hypothèses à valider
- **Étoiles par apprentissage** : l'unique étoile du jour est créditée à l'apprentissage de la leçon terminée ; « étoiles disponibles » = nombre de leçons du parcours. **Niveau** d'un apprentissage = 1 + unités terminées ; niveau global = 1 + (leçons terminées ÷ 5).
- **Le jour** est calculé en UTC (identique côté règles Firestore) : le changement de jour a lieu à 1 h ou 2 h, heure de Paris.
- Nom d'utilisateur : 3 à 100 caractères, lettres/chiffres/`_ . -`, insensible à la casse.
- Image de profil importée : réduite à 160 px et stockée dans Firestore (pas de Cloud Storage configuré).
