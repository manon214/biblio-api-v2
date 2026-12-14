// tests des fonctions de src/utils/emprunts.js (sans base ni serveur)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dateRetourPrevue, estEnRetard, peutEmprunter } from '../src/utils/emprunts.js';

test('retour prévu 14 jours après', () => {
  assert.equal(dateRetourPrevue('2026-12-01'), '2026-12-15');
});

test('retour prévu : passage au mois (et à l\'année) suivant', () => {
  assert.equal(dateRetourPrevue('2026-12-25'), '2027-01-08');
});

test('un emprunt rendu n\'est jamais en retard', () => {
  const emprunt = { dateRetourPrevue: '2026-12-01', dateRetour: '2026-12-10' };
  assert.equal(estEnRetard(emprunt, new Date('2026-12-20')), false);
});

test('un emprunt en cours dont la date prévue est passée est en retard', () => {
  const emprunt = { dateRetourPrevue: '2026-12-15', dateRetour: null };
  assert.equal(estEnRetard(emprunt, new Date('2026-12-20')), true);
});

test('un emprunt en cours dont la date prévue n\'est pas passée n\'est pas en retard', () => {
  const emprunt = { dateRetourPrevue: '2026-12-15', dateRetour: null };
  assert.equal(estEnRetard(emprunt, new Date('2026-12-10')), false);
});

test('peutEmprunter(2) → true', () => {
  assert.equal(peutEmprunter(2), true);
});

test('peutEmprunter(3) → false', () => {
  assert.equal(peutEmprunter(3), false);
});
