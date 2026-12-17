# Diagnostiquer les erreurs fréquentes

Support hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.

## Repère 1

**symptome**

git: command not found

**cause**

Git est absent ou le terminal n’a pas été relancé.

**action**

Installer Git, fermer puis rouvrir VS Code et vérifier git --version.

## Repère 2

**symptome**

fatal: not a git repository

**cause**

Le terminal se trouve dans le mauvais dossier ou Git n’est pas initialisé.

**action**

Vérifier le dossier courant, puis lancer git init seulement si nécessaire.

## Repère 3

**symptome**

Author identity unknown

**cause**

Le nom ou le courriel Git n’est pas configuré.

**action**

Renseigner user.name et user.email, puis contrôler la configuration.

## Repère 4

**symptome**

Rien dans git diff

**cause**

Les changements sont déjà indexés ou aucun fichier n’a changé.

**action**

Essayer git diff --staged puis git status.

## Repère 5

**symptome**

Un fichier modifié n’entre pas dans le commit

**cause**

Le fichier a été modifié après git add.

**action**

Exécuter de nouveau git add FICHIER puis relire git diff --staged.

## Repère 6

**symptome**

Trop de fichiers indexés

**cause**

git add . a sélectionné un périmètre trop large.

**action**

Utiliser git restore --staged . puis sélectionner précisément les fichiers.

## Repère 7

**symptome**

remote origin already exists

**cause**

Un remote nommé origin existe déjà.

**action**

Inspecter git remote -v et confirmer l’URL avant toute correction.

## Repère 8

**symptome**

src refspec main does not match any

**cause**

Aucun commit n’existe ou la branche porte un autre nom.

**action**

Créer le premier commit puis vérifier git branch --show-current.

## Repère 9

**symptome**

Push rejeté non-fast-forward

**cause**

Le dépôt distant possède un historique différent.

**action**

Vérifier si GitHub a initialisé le dépôt avec un README avant de décider.

## Repère 10

**symptome**

Demande de mot de passe rejetée

**cause**

GitHub n’accepte pas le mot de passe du compte pour Git en ligne de commande.

**action**

Utiliser le navigateur, Git Credential Manager, GitHub CLI, un PAT ou SSH. Ne jamais coller un secret dans le chat.

## Repère 11

**symptome**

Page 404

**cause**

La source GitHub Pages est incorrecte ou index.html est absent.

**action**

Vérifier main, /(root), l’onglet Actions et le nom exact du fichier.

## Repère 12

**symptome**

CSS ou images absents

**cause**

Le chemin est absolu ou la casse ne correspond pas.

**action**

Utiliser des chemins relatifs et comparer exactement les noms de fichiers.

## Repère 13

**symptome**

PWA non installable

**cause**

Le manifeste ou le service worker contient une erreur.

**action**

Vérifier Console, Application et Réseau. Ce parcours V1 n’active pas la PWA.
