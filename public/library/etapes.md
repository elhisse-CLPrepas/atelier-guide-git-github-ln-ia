# Le parcours pratique en quatorze étapes

Support hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.

## Ouvrir le bon dossier

**numero**

1

**action**

Ouvrez la racine du mini-site V2 dans VS Code et contrôlez le répertoire courant.

**commandes**

Get-Location

**preuve**

index.html est visible à la racine choisie.

## Contrôler la structure

**numero**

2

**action**

Inventoriez HTML, CSS, JavaScript, JSON et ressources sans modifier.

**commandes**

Get-ChildItem -Recurse

**preuve**

La structure réelle est comprise et documentée.

## Préparer .gitignore

**numero**

3

**action**

Excluez fichiers système, temporaires, dépendances et secrets avant l’ajout global.

**commandes**

git check-ignore -v CHEMIN

**preuve**

Aucun secret ou fichier local inutile ne sera suivi.

## Préparer README.md

**numero**

4

**action**

Documentez objectif, technologies, exécution locale, publication et auteur.

**commandes**

git diff -- README.md

**preuve**

Le projet possède une identité et une procédure lisibles.

## Initialiser Git

**numero**

5

**action**

Initialisez seulement si aucun dépôt n’existe, puis utilisez main.

**commandes**

git init
git branch -M main
git status

**preuve**

Git répond dans le bon dossier sur la branche main.

## Créer le premier commit

**numero**

6

**action**

Indexez uniquement .gitignore et README.md, contrôlez puis validez.

**commandes**

git add .gitignore README.md
git diff --staged
git commit -m "chore: initialiser la documentation du projet"

**preuve**

Un premier commit simple apparaît dans l’historique.

## Ajouter le mini-site

**numero**

7

**action**

Sélectionnez les dossiers réellement présents et contrôlez la zone de préparation.

**commandes**

git add index.html assets data .nojekyll
git diff --staged

**preuve**

Le prochain commit contient le site et aucun fichier inutile.

## Réaliser une amélioration contrôlée

**numero**

8

**action**

Modifiez une seule intention, observez le diff et créez un commit distinct.

**commandes**

git status
git diff
git add CHEMIN-DU-FICHIER
git diff --staged

**preuve**

Au moins trois commits cohérents sont disponibles.

## Créer le dépôt GitHub

**numero**

9

**action**

Créez mini-site-v2 sans README, .gitignore ni licence distante.

**commandes**

Aucune commande locale

**preuve**

Le dépôt GitHub vide affiche son URL HTTPS.

## Relier le dépôt local

**numero**

10

**action**

Ajoutez origin après vérification exacte de l’URL.

**commandes**

git remote add origin URL-DU-DEPOT
git remote -v

**preuve**

origin pointe vers le bon propriétaire et le bon dépôt.

## Vérifier dans GitHub

**numero**

11

**action**

Après accord humain et push, contrôlez fichiers, branche, commits et absence de secrets.

**commandes**

git push -u origin main

**preuve**

Les commits locaux sont visibles sur GitHub.

## Configurer GitHub Pages

**numero**

12

**action**

Choisissez Settings > Pages > Deploy from a branch > main > /(root).

**commandes**

Configuration dans GitHub

**preuve**

Le déploiement apparaît dans Actions et une URL Pages est fournie.

## Tester l’adresse publique

**numero**

13

**action**

Testez accueil, menus, styles, scripts, JSON, casse et affichage mobile.

**commandes**

Outils Console et Réseau du navigateur

**preuve**

Aucune erreur bloquante ou ressource 404.

## Produire les preuves

**numero**

14

**action**

Réunissez historique, URLs, branche, tests et décision humaine finale.

**commandes**

git log --oneline --graph --decorate --all

**preuve**

La fiche de preuves est complète et imprimable.
