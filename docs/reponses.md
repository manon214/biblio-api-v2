# Partie 1 : schéma

## 1.1 Schéma

Voir schema.png (ou schema.pdf).

Tables : auteurs, categories, livres, utilisateurs, emprunts.
Relations 1 -> n : auteurs -> livres, categories -> livres, livres -> emprunts, utilisateurs -> emprunts.

## 1.2 Dans quelle table met-on la clé étrangère vers les catégories ? Pourquoi pas l'inverse ?

Dans la table livres (colonne categorie_id).
Un livre a une seule catégorie donc on peut stocker un seul id. Une catégorie a plusieurs livres, donc si on mettait la clé dans categories il faudrait plusieurs id dans une même case, ce qui ne marche pas. La clé étrangère va toujours du côté "n".

## 1.3 Pourquoi une table emprunts et pas une colonne "emprunté_par" dans livres ?

Avec une colonne on saurait seulement qui a le livre maintenant, et à chaque nouvel emprunt on effacerait l'ancien. On perdrait l'historique.
Avec une table à part, on a une ligne par emprunt avec les dates, donc on garde tous les emprunts passés et on peut calculer les retards ou compter les emprunts en cours d'un lecteur.

## 1.4 Quelle relation entre utilisateurs et livres à travers emprunts ?

C'est une relation plusieurs à plusieurs (n-n) : un utilisateur peut emprunter plusieurs livres et un livre peut être emprunté par plusieurs utilisateurs (pas en même temps).
La table emprunts est une table d'association (ou table de jointure). Elle a en plus ses propres colonnes (les dates).
