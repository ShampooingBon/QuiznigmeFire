# Quiznigme Fire — prototype web avec mascottes animées

Ce ZIP contient une base web exécutable construite avec Vite, TypeScript et GSAP, dans l'esprit technique du dépôt Quiznigme fourni comme référence.

## Mascottes incluses

- `public/images/cat.png` : chat normal fourni.
- `public/images/cat-noel.png` : chat de Noël fourni.

Les deux images sont intégrées dans le composant `src/mascot.ts`, avec des réglages indépendants. Les clignements sont simulés par des paupières SVG superposées et la bouche est masquée au repos puis dévoilée pendant la parole.

Les coordonnées sont des premiers réglages visuels sur les illustrations 1536 × 1536. Elles pourront être affinées après aperçu dans le navigateur. Les deux images sources sont conservées sans retouche.

## Logos et Halloween

Les dossiers `public/logos/` et les emplacements de thème sont prévus pour recevoir ultérieurement les trois logos. Le chat Halloween n'est pas inclus, conformément à la demande : il sera ajouté séparément quand son image sera fournie.

## Lancer le projet

Installer Node.js (version 20 ou plus), puis dans ce dossier :

```bash
npm install
npm run dev
```

Pour vérifier la version de production :

```bash
npm run build
npm run preview
```

## Fichiers principaux

- `src/main.ts` : interface de démonstration et menu.
- `src/mascot.ts` : animation des yeux, de la bouche et flottement.
- `src/style.css` : apparence responsive.
- `public/images/` : les deux mascottes.

## Limites de cette livraison

Cette archive est un **prototype web exécutable centré sur l'interface et les deux mascottes animées**. Elle ne contient pas encore l'ensemble des fonctionnalités métier prévues pour Quiznigme Fire (Firebase Authentication, Firestore, FCM, parcours pédagogiques complets, bibliothèque dynamique, étoiles/flammes synchronisées, partage de scores). Ces parties devront être ajoutées dans les étapes suivantes avec les configurations Firebase réelles.

Les quatre valeurs évoquées précédemment ne sont pas incluses dans le ZIP et aucune donnée secrète n'est demandée ou stockée dans le navigateur.
