import { Router } from 'express';
import { z } from 'zod';
import { and, eq, isNull } from 'drizzle-orm';
import { db } from '../db/index.js';
import { emprunts, livres } from '../db/schema.js';
import { validate } from '../middlewares/validate.js';
import { authentifier, autoriser } from '../middlewares/auth.js';
import { aujourdhuiTexte, dateRetourPrevue, estEnRetard, peutEmprunter } from '../utils/emprunts.js';

const router = Router();
router.use(authentifier);  // il faut être connecté pour toutes ces routes

const EmpruntSchema = z.object({ livreId: z.number().int().positive() });

// POST /api/emprunts : emprunter un livre
router.post('/', validate(EmpruntSchema), (req, res) => {
  const { livreId } = req.body;

  // le livre existe ?
  const livre = db.select().from(livres).where(eq(livres.id, livreId)).get();
  if (!livre) return res.status(404).json({ erreur: 'Livre introuvable' });

  // déjà emprunté ? (emprunt sans date de retour)
  const enCours = db.select().from(emprunts)
    .where(and(eq(emprunts.livreId, livreId), isNull(emprunts.dateRetour)))
    .all();
  if (enCours.length) return res.status(409).json({ erreur: 'Livre déjà emprunté' });

  // déjà 3 emprunts en cours ?
  const mesEnCours = db.select().from(emprunts)
    .where(and(eq(emprunts.utilisateurId, req.utilisateur.id), isNull(emprunts.dateRetour)))
    .all();
  if (!peutEmprunter(mesEnCours.length)) return res.status(409).json({ erreur: 'Déjà 3 emprunts en cours' });

  const aujourdhui = aujourdhuiTexte();
  const [emprunt] = db.insert(emprunts).values({
    livreId, utilisateurId: req.utilisateur.id,
    dateEmprunt: aujourdhui, dateRetourPrevue: dateRetourPrevue(aujourdhui),
  }).returning().all();
  res.status(201).json(emprunt);
});

// GET /api/emprunts/moi : mes emprunts avec le livre
// (à mettre avant /:id sinon "moi" est pris pour un id)
router.get('/moi', (req, res) => {
  const mes = db.query.emprunts.findMany({
    where: eq(emprunts.utilisateurId, req.utilisateur.id),
    with: { livre: true },
  }).sync();
  res.json(mes);
});

// PATCH /api/emprunts/:id/retour : rendre un livre (le propriétaire ou un admin)
router.patch('/:id/retour', (req, res) => {
  const emprunt = db.select().from(emprunts).where(eq(emprunts.id, Number(req.params.id))).get();
  if (!emprunt) return res.status(404).json({ erreur: 'Emprunt introuvable' });
  if (emprunt.utilisateurId !== req.utilisateur.id && req.utilisateur.role !== 'admin') {
    return res.status(403).json({ erreur: "Ce n'est pas votre emprunt" });
  }
  if (emprunt.dateRetour) return res.status(409).json({ erreur: 'Livre déjà rendu' });

  const [rendu] = db.update(emprunts).set({ dateRetour: aujourdhuiTexte() })
    .where(eq(emprunts.id, emprunt.id)).returning().all();
  res.json(rendu);
});

// GET /api/emprunts?enRetard=true (admin)
router.get('/', autoriser('admin'), (req, res) => {
  const tous = db.query.emprunts.findMany({ with: { livre: true } }).sync();
  if (req.query.enRetard === 'true') return res.json(tous.filter((e) => estEnRetard(e)));
  res.json(tous);
});

export default router;
