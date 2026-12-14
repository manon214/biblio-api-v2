// SEED : remplir la base avec des données de départ (npm run seed)
import bcrypt from 'bcryptjs';
import { sql } from 'drizzle-orm';
import { db } from './index.js';
import { auteurs, livres, utilisateurs, categories, emprunts } from './schema.js';
import { aujourdhuiTexte, dateRetourPrevue } from '../utils/emprunts.js';

// on vide les emprunts en premier à cause des clés étrangères
db.delete(emprunts).run(); db.delete(livres).run(); db.delete(categories).run();
db.delete(auteurs).run(); db.delete(utilisateurs).run();
db.run(sql`DELETE FROM sqlite_sequence`);   // les id recommencent à 1

const [roman, jeunesse] = db.insert(categories).values([
  { nom: 'Roman' }, { nom: 'Jeunesse' }, { nom: 'Science' },
]).returning().all();

const [hugo, camus, sx] = db.insert(auteurs).values([
  { nom: 'Hugo', pays: 'France' }, { nom: 'Camus', pays: 'France' }, { nom: 'Saint-Exupéry', pays: 'France' },
]).returning().all();

const [miserables] = db.insert(livres).values([
  { titre: 'Les Misérables', annee: 1862, auteurId: hugo.id, categorieId: roman.id },
  { titre: 'Notre-Dame de Paris', annee: 1831, auteurId: hugo.id, categorieId: roman.id },
  { titre: "L'Étranger", annee: 1942, auteurId: camus.id, categorieId: roman.id },
  { titre: 'Le Petit Prince', annee: 1943, auteurId: sx.id, categorieId: jeunesse.id },
]).returning().all();

const [, lecteur] = db.insert(utilisateurs).values([
  { email: 'admin@biblio.fr', motDePasse: bcrypt.hashSync('admin123', 10), role: 'admin' },
  { email: 'lecteur@biblio.fr', motDePasse: bcrypt.hashSync('lecteur123', 10), role: 'lecteur' },
]).returning().all();

// un emprunt en cours pour le lecteur
const aujourdhui = aujourdhuiTexte();
db.insert(emprunts).values({
  livreId: miserables.id, utilisateurId: lecteur.id,
  dateEmprunt: aujourdhui, dateRetourPrevue: dateRetourPrevue(aujourdhui),
}).run();

console.log('Base remplie : 3 catégories, 3 auteurs, 4 livres, 2 utilisateurs, 1 emprunt');
