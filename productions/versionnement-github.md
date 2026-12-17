---
visibility: public
axis: publication
status: Préparation du premier envoi GitHub
date: 2026-12-17
description: Versionner les sources de la PWA et préparer leur envoi vers le dépôt indépendant de l’atelier.
---
# Versionner le livre vivant sur GitHub

## Objectif

Conserver l’historique local de la PWA et l’envoyer sur `elhisse-CLPrepas/atelier-guide-git-github-ln-ia`, à la demande du Professeur. Le dépôt local est le dossier `livre-ln-ia/`. Les premiers commits de création du site sont conservés.

## Contenu du commit

La documentation du dépôt GitHub, le prompt maître actualisé, les consignes de travail et le rapport de livraison initial sont enregistrés avec les sources. Le catalogue est reconstruit pour inclure les nouvelles traces de publication.

Les dépendances installées, la sortie compilée, les journaux et les fichiers d’environnement sont exclus par `.gitignore`. Les fichiers sources, le verrou des dépendances, les contenus et les ressources du logo sont conservés.

## Vérification et envoi

Avant le commit : lire les différences, exécuter les tests et la compilation, contrôler les fichiers préparés. Avant le push : vérifier l’adresse d’`origin` et les références distantes. Envoyer `main` sans forcer et configurer le suivi `origin/main`.

La preuve du push est l’égalité entre le commit local de `main` et la référence `refs/heads/main` lue sur GitHub. Le bilan de séance indique le hash effectivement vérifié. Cette trace de préparation ne constitue pas à elle seule une preuve d’envoi.

## Limite

Un push des sources ne déploie pas automatiquement GitHub Pages et ne remplace pas le déploiement Sites existant. Ces opérations restent distinctes.
