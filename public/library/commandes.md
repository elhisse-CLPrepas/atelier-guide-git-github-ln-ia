# Les commandes Git essentielles

Support hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.

## Repère 1

**numero**

1

**commande**

git config

**intention**

Configurer l’identité et les préférences

**exemple**

git config --global user.name "VOTRE NOM"
git config --global user.email "votre-adresse@example.com"
git config --global init.defaultBranch main

**preuve**

git config --global --list

## Repère 2

**numero**

2

**commande**

git init / git clone

**intention**

Créer un dépôt local ou copier un dépôt existant

**exemple**

git init

**preuve**

Un dossier interne .git existe et git status répond

## Repère 3

**numero**

3

**commande**

git status

**intention**

Observer l’état réel du dépôt

**exemple**

git status --short

**preuve**

La liste des fichiers non suivis, modifiés ou indexés

## Repère 4

**numero**

4

**commande**

git add

**intention**

Préparer une version précise pour le prochain commit

**exemple**

git add index.html

**preuve**

Le fichier apparaît dans Staged Changes

## Repère 5

**numero**

5

**commande**

git diff

**intention**

Contrôler les modifications avant validation

**exemple**

git diff
git diff --staged

**preuve**

Le premier affiche le travail non indexé, le second le prochain commit

## Repère 6

**numero**

6

**commande**

git commit

**intention**

Enregistrer un instantané local cohérent

**exemple**

git commit -m "feat: ajouter le mini-site V2"

**preuve**

Un nouvel identifiant apparaît dans git log

## Repère 7

**numero**

7

**commande**

git log

**intention**

Relire l’histoire du projet

**exemple**

git log --oneline --graph --decorate --all

**preuve**

Une liste lisible des commits et branches

## Repère 8

**numero**

8

**commande**

git restore

**intention**

Désindexer ou abandonner une modification locale avec prudence

**exemple**

git restore --staged index.html

**preuve**

Le fichier quitte la zone de préparation sans perdre sa modification

## Repère 9

**numero**

9

**commande**

git remote

**intention**

Relier le dépôt local à GitHub

**exemple**

git remote add origin https://github.com/VOTRE-IDENTIFIANT/mini-site-v2.git
git remote -v

**preuve**

origin affiche exactement l’URL attendue

## Repère 10

**numero**

10

**commande**

git push / git pull

**intention**

Envoyer ou récupérer les commits distants

**exemple**

git push -u origin main

**preuve**

Les commits locaux sont visibles dans le dépôt GitHub
