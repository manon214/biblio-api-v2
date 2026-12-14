// LE SCHÉMA : on décrit les tables en JavaScript. L'ORM s'occupe du SQL.
import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';

export const auteurs = sqliteTable('auteurs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nom: text('nom').notNull().unique(),
  pays: text('pays'),
});

export const livres = sqliteTable('livres', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  titre: text('titre').notNull(),
  annee: integer('annee'),
  auteurId: integer('auteur_id').notNull().references(() => auteurs.id, { onDelete: 'cascade' }),  // clé étrangère
});

export const utilisateurs = sqliteTable('utilisateurs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  motDePasse: text('mot_de_passe').notNull(),          // JAMAIS en clair : on stocke un hash bcrypt
  role: text('role', { enum: ['lecteur', 'admin'] }).notNull().default('lecteur'),
});

// Les RELATIONS : un auteur a plusieurs livres, un livre a un auteur
export const auteursRelations = relations(auteurs, ({ many }) => ({ livres: many(livres) }));
export const livresRelations = relations(livres, ({ one }) => ({
  auteur: one(auteurs, { fields: [livres.auteurId], references: [auteurs.id] }),
}));
