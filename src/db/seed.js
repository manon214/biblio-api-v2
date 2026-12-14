// SEED : remplir la base avec des données de départ (npm run seed)
import bcrypt from 'bcryptjs';
import { sql } from 'drizzle-orm';
import { db } from './index.js';
import { auteurs, livres, utilisateurs } from './schema.js';

db.delete(livres).run(); db.delete(auteurs).run(); db.delete(utilisateurs).run();
db.run(sql`DELETE FROM sqlite_sequence`);   // les id recommencent à 1

const [hugo, camus, sx] = db.insert(auteurs).values([
  { nom: 'Hugo', pays: 'France' }, { nom: 'Camus', pays: 'France' }, { nom: 'Saint-Exupéry', pays: 'France' },
]).returning().all();

db.insert(livres).values([
  { titre: 'Les Misérables', annee: 1862, auteurId: hugo.id },
  { titre: 'Notre-Dame de Paris', annee: 1831, auteurId: hugo.id },
  { titre: "L'Étranger", annee: 1942, auteurId: camus.id },
  { titre: 'Le Petit Prince', annee: 1943, auteurId: sx.id },
]).run();

db.insert(utilisateurs).values([
  { email: 'admin@biblio.fr', motDePasse: bcrypt.hashSync('admin123', 10), role: 'admin' },
  { email: 'lecteur@biblio.fr', motDePasse: bcrypt.hashSync('lecteur123', 10), role: 'lecteur' },
]).run();

console.log('✅ Base remplie : 3 auteurs, 4 livres, 2 utilisateurs');
