/** Jour « réel » au format AAAA-MM-JJ, en UTC : c'est le même calcul que celui des règles Firestore
 *  (request.time), ce qui empêche de gagner une deuxième étoile en changeant l'heure de l'appareil. */
export const todayId = (d = new Date()) => d.toISOString().slice(0, 10);
export function addDays(day: string, n: number): string {
  const d = new Date(day + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return todayId(d);
}
export const dateFr = (ms: number) => new Date(ms).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
