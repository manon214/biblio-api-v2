// tests de l'API pour les catégories et les emprunts
// attention : ces tests modifient la base, c'est pour ça qu'il y a un pretest qui relance le seed
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';

async function connexion(email, motDePasse) {
  const { body } = await request(app).post('/api/auth/connexion').send({ email, motDePasse });
  return body.token;
}

test('GET /api/categories → 200 et une liste', async () => {
  const rep = await request(app).get('/api/categories');
  assert.equal(rep.status, 200);
  assert.ok(Array.isArray(rep.body));
  assert.ok(rep.body.length >= 3);
});

test('POST /api/categories en lecteur → 403', async () => {
  const token = await connexion('lecteur@biblio.fr', 'lecteur123');
  const rep = await request(app).post('/api/categories').set('Authorization', `Bearer ${token}`).send({ nom: 'Policier' });
  assert.equal(rep.status, 403);
});

test('POST /api/emprunts sans token → 401', async () => {
  const rep = await request(app).post('/api/emprunts').send({ livreId: 2 });
  assert.equal(rep.status, 401);
});

test('POST /api/emprunts avec un livreId inconnu → 404', async () => {
  const token = await connexion('lecteur@biblio.fr', 'lecteur123');
  const rep = await request(app).post('/api/emprunts').set('Authorization', `Bearer ${token}`).send({ livreId: 9999 });
  assert.equal(rep.status, 404);
});

test('emprunter un livre libre → 201, puis une 2e fois → 409', async () => {
  const token = await connexion('lecteur@biblio.fr', 'lecteur123');
  const ok = await request(app).post('/api/emprunts').set('Authorization', `Bearer ${token}`).send({ livreId: 2 });
  assert.equal(ok.status, 201);
  assert.ok(ok.body.dateRetourPrevue);
  const ko = await request(app).post('/api/emprunts').set('Authorization', `Bearer ${token}`).send({ livreId: 2 });
  assert.equal(ko.status, 409);
});

test('rendre le livre → 200 et dateRetour remplie, puis une 2e fois → 409', async () => {
  const token = await connexion('lecteur@biblio.fr', 'lecteur123');
  const emprunt = await request(app).post('/api/emprunts').set('Authorization', `Bearer ${token}`).send({ livreId: 3 });
  assert.equal(emprunt.status, 201);
  const ok = await request(app).patch(`/api/emprunts/${emprunt.body.id}/retour`).set('Authorization', `Bearer ${token}`);
  assert.equal(ok.status, 200);
  assert.ok(ok.body.dateRetour);
  const ko = await request(app).patch(`/api/emprunts/${emprunt.body.id}/retour`).set('Authorization', `Bearer ${token}`);
  assert.equal(ko.status, 409);
});

test('GET /api/livres?categorie=2 → seulement les livres de cette catégorie', async () => {
  const rep = await request(app).get('/api/livres?categorie=2');
  assert.equal(rep.status, 200);
  assert.ok(rep.body.donnees.every((l) => l.categorieId === 2));
});
