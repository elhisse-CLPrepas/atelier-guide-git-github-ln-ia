# Sources de la PWA LN-IA

Ce dépôt est indépendant de l’ancien guide. Destination GitHub : `https://github.com/elhisse-CLPrepas/atelier-guide-git-github-ln-ia.git`.

Lire `README.md` avant les changements. Conserver une trace de chaque production dans `productions/` avec ses métadonnées, son état réel, ses décisions et ses vérifications. Garder les secrets et notes privées hors des sources publiées. Les archives dans `content/heritage/` sont des références historiques ; le prompt maître y contient aussi le cadre actif de l’atelier.

Avant un commit de l’application, exécuter `npm.cmd test` et `npm.cmd run build`. Relire les différences et les fichiers préparés. Ne pas versionner `node_modules/`, `dist/` ou les secrets. Préserver les travaux présents et l’historique distant ; ne pas forcer un push.

Le distant `origin` correspond à GitHub. Les outils Sites utilisent leur propre destination de sauvegarde. Un push GitHub ne prouve pas un déploiement. Ne publier une nouvelle version du site que dans le cadre d’une demande de publication.

GitHub Pages utilise GitHub Actions : `.github/workflows/pages.yml` compile avec `LN_IA_BASE=/atelier-guide-git-github-ln-ia/` et publie `dist/`. Lorsqu’une publication est demandée, suivre le workflow jusqu’à sa conclusion et vérifier les ressources HTTPS du site. Les pull requests exécutent les contrôles sans publication.
