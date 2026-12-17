---
visibility: public
axis: publication
status: GitHub Pages activé
date: 2026-12-17
description: Publier la PWA Vite sur GitHub Pages après les tests et contrôler le chemin du dépôt.
---
# Publier le livre vivant sur GitHub Pages

## Validation de départ

Le Professeur a confirmé le contrôle visuel de l’aperçu local le 17 décembre 2026 et demandé une configuration GitHub Pages adaptée à la PWA. Cette validation est une observation rapportée par l’utilisateur ; elle ne remplace pas le contrôle du site distant après publication.

## Configuration retenue

Le dépôt public `elhisse-CLPrepas/atelier-guide-git-github-ln-ia` utilise la source **GitHub Actions** pour GitHub Pages. Le workflow `.github/workflows/pages.yml` installe Node.js 24, les dépendances verrouillées, exécute les tests, compile la PWA et publie uniquement `dist/` après réussite des contrôles.

Le 17 décembre 2026, l’API GitHub a confirmé l’activation de Pages avec `build_type: workflow` et `https_enforced: true`. La réussite d’une publication doit encore être confirmée par l’exécution Actions et les réponses HTTP de la version publiée.

Les pull requests vers `main` sont testées sans publication. Les push sur `main` et le lancement manuel du workflow déclenchent une publication. Le job de déploiement utilise l’environnement `github-pages` et les permissions `pages: write` et `id-token: write`.

## Chemin de la PWA

La compilation GitHub Pages utilise `LN_IA_BASE=/atelier-guide-git-github-ln-ia/`. Les scripts, styles, le manifeste et le service worker doivent être servis sous ce chemin. Le manifeste conserve un démarrage et un périmètre limités à ce dépôt.

L’adresse attendue est :

```text
https://elhisse-clprepas.github.io/atelier-guide-git-github-ln-ia/
```

Le workflow et la réponse HTTP du site permettent de vérifier la publication réelle. Une adresse attendue n’est pas à elle seule une preuve de déploiement.

## Mise à jour et lecture hors connexion

Le service worker précache le catalogue, les chapitres, le guide et les ressources de la PWA. Une première connexion est nécessaire. Une nouvelle édition est proposée dans l’application ; « Mettre à jour » active la nouvelle version. Les notes et signets restent dans le navigateur.

Les données locales du site Sites et de GitHub Pages appartiennent à des origines différentes. Exportez le carnet depuis le premier site, puis importez-le sur GitHub Pages si vous souhaitez retrouver vos notes et signets.

## Sources officielles

- [Vite : déploiement sur GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)
- [GitHub : workflows personnalisés Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
