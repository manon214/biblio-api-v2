import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/index.js';
import { categories } from '../db/schema.js';
import { validate } from '../middlewares/validate.js';
import { authentifier, autoriser } from '../middlewares/auth.js';

const router = Router();
const CategorieSchema = z.object({ nom: z.string().trim().min(2, 'nom obligatoire (2 caractères min)') });

// GET /api/categories (public) : les catégories avec leurs livres
router.get('/', (req, res) => res.json(db.query.categories.findMany({ with: { livres: true } }).sync()));

// POST /api/categories (admin)
// si le nom existe déjà, la base renvoie une erreur UNIQUE -> 409 dans gestionErreurs
router.post('/', authentifier, autoriser('admin'), validate(CategorieSchema), (req, res) => {
  const [categorie] = db.insert(categories).values(req.body).returning().all();
  res.status(201).json(categorie);
});

export default router;
