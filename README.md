# LN-IA — Le livre vivant de l’atelier

Bibliothèque PWA indépendante de l’ancien guide, créée le 17 décembre 2026 pour le Professeur Abderrahman El Hisse et ORIA CODE.

## Utiliser et développer

Node.js 22.12 ou ultérieur est requis. Sous Windows, utilisez `npm.cmd` si PowerShell bloque `npm.ps1`.

```powershell
cd 'D:\GITHUB-SECURITE\atelier-guide Git-GitHub-ln-in\livre-ln-ia'
npm.cmd ci
npm.cmd run dev
```

Compilation et vérification :

```powershell
npm.cmd run build
npm.cmd run preview
```

Le mode développement utilise le rechargement à chaud Vite. Le service worker est activé dans la version compilée : testez l’installation et le hors connexion sur la prévisualisation de production ou sur le déploiement HTTPS.

## Lanceur Windows — aperçu du futur GitHub Pages

Double-cliquez sur **`Visualiser-PWA-GitHub-Pages.cmd`** dans ce dossier. Le lanceur reconstruit la PWA, vérifie ses ressources et ouvre le navigateur à `http://127.0.0.1:4173/atelier-guide-git-github-ln-ia/`. Gardez la fenêtre ouverte ; `Ctrl+C` arrête le serveur.

Node.js et les dépendances doivent être installés (`npm.cmd ci` si nécessaire). Le lanceur fonctionne aussi depuis un chemin contenant des espaces. Pour changer de port : `Visualiser-PWA-GitHub-Pages.cmd -Port 4174`.

Il s’agit d’un aperçu local de production avec le préfixe du dépôt, sans publication distante. Le navigateur conserve ses notes et son cache pour cette adresse locale. Pour contrôler le lanceur sans ouvrir de navigateur : `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/visualiser-pages.ps1 -VerifyOnly`.

## Ajouter une production

Créez un fichier `.md` dans `productions/` avec ce bloc au début :

```yaml
---
visibility: public
axis: pratique
status: En cours
date: 2026-12-17
description: Le résultat et son utilité.
---
# Titre
```

Axes : `fondations`, `pratique`, `oria`, `preuves`, `publication`. Documentez l’objectif, les fichiers, les choix, les preuves, les limites et le prochain geste. Toute production sans `visibility: public` est exclue du catalogue. Les fichiers de travail privés restent hors du dépôt de publication : l’exclusion du catalogue ne les exclut pas du dépôt source.

`scripts/catalogue.mjs` ne lit que les documents racine explicitement autorisés, les données du guide et les productions publiques. Il conserve des instantanés dans `content/heritage/` pour rendre le projet reconstructible seul. Il retire de `public/library/` les anciens chapitres générés qui ont été supprimés, renommés ou retirés du catalogue.

## Fonctions du lecteur

Recherche sur les titres et le texte, filtres par axe, tri, grille ou liste, sommaire, taille du texte, mode nuit, concentration, progression, signets, notes personnelles, téléchargement Markdown et impression. Le carnet JSON s’exporte et s’importe ; l’import fusionne les signets et remplace les notes des chapitres correspondants.

Les données personnelles sont stockées dans `localStorage`, sans compte ni synchronisation distante. Les exportations évitent leur perte lors d’un nettoyage du navigateur. Aucun téléversement public depuis le navigateur n’est proposé ; la publication passe par les sources relues.

## PWA et mises à jour

### Révision 1.1

Les lectures marquées comme terminées restent validées après défilement. Les anciens carnets sont conservés et leurs champs sont normalisés à la lecture. Les axes, signets et carnet possèdent des adresses restaurables. Les réponses obsolètes et actions différées du lecteur sont écartées lors d’un changement de page. La recherche fonctionne aussi sans accents.

Après un déploiement, exécuter `npm.cmd run audit:live` pour vérifier les ressources HTTPS et les empreintes de tous les chapitres. Pour exiger une édition précise : `npm.cmd run audit:live -- https://elhisse-clprepas.github.io/atelier-guide-git-github-ln-ia/ 1.1.0`. Ces contrôles ne remplacent pas une inspection visuelle et un essai hors connexion sur appareil.

Le manifeste utilise un affichage autonome et des icônes 192/512, dont une version maskable. Workbox précache les chapitres, le catalogue, le guide, le logo et les fichiers compilés. Le service worker attend l’action « Mettre à jour » avant d’activer une nouvelle édition. « Recharger » déclenche une recherche de mise à jour. Une première connexion réussie est nécessaire pour le hors connexion.

La disponibilité de l’installation dépend du navigateur. Le bouton fournit les instructions si l’événement d’installation natif n’est pas disponible. Sur iOS : Safari, Partager, Sur l’écran d’accueil.

## Publication autonome

Dépôt GitHub fourni par le propriétaire : [elhisse-CLPrepas/atelier-guide-git-github-ln-ia](https://github.com/elhisse-CLPrepas/atelier-guide-git-github-ln-ia). Adresse Git : `https://github.com/elhisse-CLPrepas/atelier-guide-git-github-ln-ia.git`.

Le distant `origin` de ce dossier est destiné à ce dépôt GitHub. Le dépôt de sauvegarde géré par Sites reste indépendant et est utilisé directement par les outils de publication Sites. Un push vers GitHub n’active pas automatiquement GitHub Pages ; les réglages ou le workflow correspondants doivent être configurés et vérifiés séparément.

### GitHub Pages avec GitHub Actions

Le workflow `.github/workflows/pages.yml` teste et compile la PWA sur les pull requests vers `main`, puis publie `dist/` lors d’un push sur `main` ou d’un lancement manuel. Dans `Settings > Pages`, la source attendue est **GitHub Actions**. La compilation utilise `LN_IA_BASE=/atelier-guide-git-github-ln-ia/`, avec contrôle du manifeste et du préfixe des ressources.

Adresse attendue : `https://elhisse-clprepas.github.io/atelier-guide-git-github-ln-ia/`. Vérifiez le résultat du job de déploiement et l’accès HTTPS avant de considérer une version comme publiée. Le lanceur Windows reproduit ce préfixe en local.

Les notes personnelles sont propres à l’origine du site. Pour passer du site Sites à GitHub Pages, exportez le carnet sur le premier site puis importez-le sur le second.

L’identité du nouveau site est conservée dans `.openai/hosting.json`. Son répertoire statique est `dist`. La publication via Sites conserve les sources et le commit correspondant à l’archive. Ne configurez jamais l’ancien dépôt comme destination de ce projet.

Après une modification, reconstruisez, vérifiez puis publiez une nouvelle version de ce même Site. Le rapport `RAPPORT-LIVRAISON.md` consigne l’URL et les résultats réellement observés.

## Organisation

- `src/` : interface, lecteur chargé séparément et stockage local.
- `productions/` : nouveaux chapitres et traces de travail.
- `content/heritage/` : instantanés des documents importés.
- `public/library/` : chapitres distribués et précachés.
- `public/guide/` : copie du support interactif hérité, avec retour au livre.
- `scripts/` : catalogue, vérification et génération des icônes.
- `dist/` : version compilée, non suivie dans Git.

## Sources techniques

[Documentation Vite](https://vite.dev/guide/) · [Vite PWA : mise à jour à la demande](https://vite-pwa-org.netlify.app/guide/prompt-for-update)
