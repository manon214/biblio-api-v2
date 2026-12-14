# Biblio API v2

API Node.js + Express + Drizzle ORM + SQLite (Zod, JWT).
Version 2 du projet biblio-api-demo : ajout des catégories et des emprunts.

AUBRY Manon

## Lancer le projet
```bash
npm install
cp .env.example .env        # Windows : copy .env.example .env
npm run db:push
npm run seed
npm run dev                 # http://localhost:3000/api/livres
npm test                    # relance le seed puis lance les tests
```
Si une ancienne base existe, supprimer biblio.db puis refaire db:push et seed.

Comptes : admin@biblio.fr / admin123 (admin) et lecteur@biblio.fr / lecteur123 (lecteur).

## Endpoints
| Méthode | URL | Accès |
|---|---|---|
| GET | /api/livres?recherche=&categorie=&page=&limite= | public |
| GET | /api/livres/:id | public |
| POST | /api/livres | connecté |
| PUT | /api/livres/:id | connecté |
| DELETE | /api/livres/:id | admin |
| GET | /api/auteurs et /api/auteurs/:id | public |
| POST | /api/auteurs | admin |
| POST | /api/auth/inscription et /api/auth/connexion | public |
| GET | /api/categories | public |
| POST | /api/categories | admin |
| POST | /api/emprunts | connecté |
| GET | /api/emprunts/moi | connecté |
| PATCH | /api/emprunts/:id/retour | connecté (propriétaire ou admin) |
| GET | /api/emprunts?enRetard=true | admin |
| GET | /api/stats/top-livres (bonus) | public |

Règles : un livre emprunté par une seule personne à la fois, 3 emprunts max en cours, retour prévu 14 jours après.
Les calculs sont dans src/utils/emprunts.js.

## Postman
Dans le dossier postman/ : la collection Biblio v2 et l'environnement Biblio local (baseUrl, token).
Faire `npm run seed` avant de lancer la collection dans le Runner.

## Docs
- docs/schema.png : schéma de la base
- docs/reponses.md : réponses aux questions 1.2 à 1.4
- docs/capture_Run.png : capture du Runner Postman
- docs/openapi.yaml : doc OpenAPI des nouveaux endpoints (bonus)
