import { Router } from 'express';
import { count, desc, eq } from 'drizzle-orm';
import { db } from '../db/index.js';
import { emprunts, livres } from '../db/schema.js';

const router = Router();

// GET /api/stats/top-livres : les 3 livres les plus empruntés
router.get('/top-livres', (req, res) => {
  const top = db.select({ livreId: livres.id, titre: livres.titre, nbEmprunts: count(emprunts.id) })
    .from(emprunts)
    .innerJoin(livres, eq(emprunts.livreId, livres.id))
    .groupBy(livres.id)
    .orderBy(desc(count(emprunts.id)))
    .limit(3)
    .all();
  res.json(top);
});

export default router;
