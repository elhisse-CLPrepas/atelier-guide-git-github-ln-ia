---
visibility: public
axis: publication
status: Méthode active
date: 2026-12-17
description: Comment enregistrer une nouvelle production et la faire entrer dans le livre vivant.
---
# De la production au chapitre publié

## Enregistrer le travail

Toute nouvelle production publique de cet atelier doit être enregistrée dans `livre-ln-ia/productions/` au format Markdown, avec un nom stable et explicite. Les travaux privés restent en dehors de ce catalogue public.

Commencez le fichier par ces métadonnées :

```yaml
---
visibility: public
axis: pratique
status: En cours
date: 2026-12-17
description: Une phrase qui présente le résultat et son utilité.
---
# Le titre de la production
```

Les axes acceptés sont `fondations`, `pratique`, `oria`, `preuves` et `publication`. Seuls les fichiers marqués `visibility: public` sont intégrés au catalogue.

## Documenter pour pouvoir reprendre

Pour chaque production, précisez :

1. L’objectif et la demande de départ.
2. Les fichiers créés ou modifiés.
3. Les choix retenus et leur raison.
4. Les vérifications effectuées et leurs résultats réels.
5. Les limites et le prochain geste.

Un état « En cours » est utile : il distingue un travail entamé d’un résultat validé. Ne marquez jamais une preuve comme obtenue sans l’avoir observée.

## Reconstruire la bibliothèque

Depuis le dossier `livre-ln-ia`, utilisez :

```powershell
npm.cmd run build
```

Cette commande synchronise les sources locales autorisées, reconstruit le catalogue, prépare les pages et génère le cache hors connexion. Les instantanés de référence permettent aussi de reconstruire le site sans l’ancien dossier.

## Mettre en ligne

La publication utilise un nouveau site distinct de l’ancien guide. Une reconstruction locale ne modifie pas à elle seule le site en ligne : il faut publier la nouvelle version avec le mécanisme de déploiement documenté dans le dépôt de la PWA.

Les notes personnelles du lecteur ne sont pas des productions publiées. Exportez-les, puis transformez les éléments à partager en un chapitre Markdown relu.

## Installer et recharger

Sur un navigateur compatible, utilisez « Installer l’application ». Sur iPhone ou iPad, ouvrez le menu Partager puis « Sur l’écran d’accueil ». Une connexion initiale est nécessaire pour préparer les contenus hors connexion.

Le bouton « Recharger » recherche une nouvelle version. Lorsqu’elle est prête, le bouton « Mettre à jour » recharge l’application avec ses nouveaux contenus. Les notes et les signets restent sur l’appareil. Une suppression des données du navigateur peut les effacer : gardez un export du carnet.
