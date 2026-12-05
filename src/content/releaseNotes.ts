/** Notes de mise à jour. Tant que la liste est vide, l'application affiche
 *  « Pas encore disponible — aucune mise à jour publiée pour le moment. »
 *  Pour publier une note, ajouter une entrée EN TÊTE de la liste, par exemple :
 *  { version: '1.0.0', date: '2026-12-20', title: 'Lancement', items: ['Première version de Quiznigme Fire'] } */
export interface ReleaseNote { version: string; date: string; title: string; items: string[] }
export const RELEASE_NOTES: ReleaseNote[] = [];
