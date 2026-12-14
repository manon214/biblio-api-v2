// fonctions pour les règles des emprunts (utilisées dans les routes et testées à part)
export const DUREE_JOURS = 14, MAX_EMPRUNTS = 3;

// date au format AAAA-MM-JJ
export function aujourdhuiTexte(date = new Date()) {
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const jj = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${mm}-${jj}`;
}

// date d'emprunt + 14 jours (en UTC pour éviter les problèmes de changement d'heure)
export function dateRetourPrevue(dateEmprunt, jours = DUREE_JOURS) {
  const d = new Date(`${dateEmprunt}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + jours);
  return d.toISOString().slice(0, 10);
}

// en retard si pas rendu et date prévue dépassée
export function estEnRetard(emprunt, aujourdhui = new Date()) {
  if (emprunt.dateRetour) return false;
  return emprunt.dateRetourPrevue < aujourdhuiTexte(aujourdhui);  // les dates AAAA-MM-JJ se comparent comme du texte
}

// max 3 emprunts en cours
export function peutEmprunter(nbEnCours) {
  return nbEnCours < MAX_EMPRUNTS;
}
