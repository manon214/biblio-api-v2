# 📚 Biblio API — démo « bonnes pratiques 2026 »

API REST Node.js + Express + **ORM Drizzle** + SQLite, avec validation (Zod), authentification JWT, rôles, sécurité et tests.

## Démarrer (5 commandes)
```bash
npm install
cp .env.example .env        # (Windows : copy .env.example .env)
npm run db:push             # crée les tables à partir du schéma (src/db/schema.js)
npm run seed                # remplit la base (3 auteurs, 4 livres, 2 utilisateurs)
npm run dev                 # lance l'API → http://localhost:3000/api/livres
```
Autres commandes : `npm test` (tests automatiques) · `npm run db:studio` (voir la base dans le navigateur).

Comptes de test : `admin@biblio.fr / admin123` et `lecteur@biblio.fr / lecteur123`.

## Tester avec Postman
Importer `biblio-api.postman_collection.json`, puis lancer les requêtes dans l'ordre (la connexion enregistre le token automatiquement).

## Organisation du code
```
src/
  db/schema.js        ← les tables (auteurs, livres, utilisateurs) et leurs relations
  db/index.js         ← la connexion à la base
  db/seed.js          ← les données de départ
  routes/             ← une route par ressource (auth, livres, auteurs)
  middlewares/        ← validation, authentification, gestion des erreurs
  app.js              ← assemblage de l'application (sécurité, routes)
  server.js           ← démarrage du serveur
tests/api.test.js     ← tests automatiques
```

## Les routes
| Méthode | Route | Accès |
|---|---|---|
| GET | /api/livres?recherche=&page=&limite= | public |
| GET | /api/livres/:id · /api/auteurs · /api/auteurs/:id | public |
| POST | /api/auth/inscription · /api/auth/connexion | public (limité : 20 essais / 15 min) |
| POST · PUT | /api/livres · /api/livres/:id | connecté |
| DELETE | /api/livres/:id | admin |
| POST | /api/auteurs | admin |
