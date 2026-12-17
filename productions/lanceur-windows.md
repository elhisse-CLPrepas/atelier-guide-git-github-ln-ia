---
visibility: public
axis: pratique
status: Lanceur disponible
date: 2026-12-17
description: Ouvrir la PWA compilee sous Windows avec le chemin du futur site GitHub Pages.
---
# Visualiser la PWA avec un lanceur Windows

## Objectif

Un double-clic sur `Visualiser-PWA-GitHub-Pages.cmd` reconstruit la bibliotheque et ouvre sa version de production dans le navigateur par defaut.

## Fonctionnement

Le lanceur utilise Node.js et les dependances deja installees. Il reconstruit le catalogue, compile avec Vite sous le prefixe `/atelier-guide-git-github-ln-ia/`, puis verifie les fichiers de la PWA. Le serveur ecoute uniquement sur `127.0.0.1`.

Avant d ouvrir le navigateur, il controle les reponses HTTP de l accueil, du catalogue, du manifeste, du service worker, d un chapitre et du guide interactif. Si le port est occupe ou si une etape echoue, il affiche un message explicite.

## Utilisation

Double-cliquer sur le lanceur et laisser sa fenetre ouverte pendant la consultation. Utiliser `Ctrl+C` pour arreter le serveur. Les changements des sources necessitent de relancer le lanceur.

Depuis PowerShell, pour utiliser un autre port :

```powershell
.\Visualiser-PWA-GitHub-Pages.cmd -Port 4174
```

Le mode de verification sans navigateur est disponible :

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/visualiser-pages.ps1 -VerifyOnly
```

## Limites

Verification du 17 decembre 2026 : lancement PowerShell en mode `-VerifyOnly` reussi, compilation de 18 chapitres et precache de 46 ressources controles. L accueil, le catalogue, le manifeste, le service worker, un chapitre et le guide ont repondu sous le prefixe du depot. Le serveur a ensuite ete arrete automatiquement. L ouverture du navigateur n a pas ete executee pendant ce test.

Cet apercu simule le chemin du futur site GitHub Pages et utilise la PWA compilee. Il ne configure ni ne publie GitHub Pages. L installation et la lecture hors connexion se verifient dans le navigateur apres une premiere connexion reussie.

Le parametre de base est transmis seulement aux processus du lanceur. Une compilation habituelle avec `npm.cmd run build` conserve sa base relative pour le site Sites existant.
