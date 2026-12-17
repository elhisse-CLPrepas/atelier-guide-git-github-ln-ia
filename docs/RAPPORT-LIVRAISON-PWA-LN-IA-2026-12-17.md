# Livraison — Le livre vivant LN-IA

Date : 17 décembre 2026. Contexte utilisateur : Africa/Casablanca.

## Résultat

La première édition de la bibliothèque PWA a été compilée, sauvegardée et déployée avec succès sur un nouveau site indépendant.

**URL déployée :** https://ln-ia-atelier-livre-vivant.elhisse.chatgpt.site

L’accès est limité au compte propriétaire. Il ne s’agit pas d’une ouverture publique à tous les visiteurs.

## Références observées

- Projet Sites : `appgprj_6b242f1d183881918ba8e70185b3d09c`.
- Déploiement : `appgdep_6b243f9774ec819185d548c31de9074b`.
- Version : `appgprj_6b242f1d183881918ba8e70185b3d09c~appgver_416a9b8bf89c8191a3132630432539ab`.
- Commit des sources publiées : `4fdfc07caaa28e019494bc71bcc866508d9f1093`.
- Statut retourné par Sites : `succeeded`, sans message d’échec.
- Sources locales : `livre-ln-ia/`.
- Archive de déploiement : `livre-ln-ia-deploiement.tar.gz`.

## Contenu et fonctions

15 productions sont organisées sur cinq axes : fondations, pratique, ORIA CODE, preuves et publication. Le catalogue rassemble le prompt maître, les rapports hérités, les données pédagogiques et trois nouveaux chapitres. Les documents hérités sont étiquetés pour situer leurs validations dans l’ancien projet.

La bibliothèque propose recherche dans les titres et les contenus, filtres, tri, grille et liste. Le lecteur propose un sommaire, une taille de texte réglable, le mode nuit, la concentration, les signets, la progression, les notes, le téléchargement Markdown et l’impression. Le guide interactif hérité est accessible dans l’exploration des axes.

Le logo LN-IA local est intégré. L’interface reprend le bleu marine et l’or du logo. Des icônes dédiées permettent l’installation de la PWA.

Les notes, signets et positions de lecture sont conservés sur l’appareil. Le carnet s’exporte et s’importe en JSON. Les productions publiées restent des fichiers Markdown relus et intégrés au catalogue lors d’une reconstruction.

## Vérifications réalisées

- Compilation de production Vite 7.3.8 réussie ; lecteur chargé dans un module séparé.
- Manifeste autonome et icônes 192/512, dont une icône maskable, présents.
- Service worker généré avec Vite PWA 1.3.0 ; 43 ressources inscrites dans le précache, environ 2 Mo.
- Intégrité SHA-256 des 15 chapitres contrôlée.
- Catalogue à cinq axes, identifiants uniques et chemins distribués vérifiés.
- Présence des chapitres, du catalogue, du logo et du guide dans le précache vérifiée.
- Deux tests réussis : fusion d’un carnet importé et refus d’un carnet invalide sans altération des données.
- Prévisualisation de production locale : réponse HTTP 200.
- Sauvegarde des sources et déploiement confirmés par Sites.

## Vérifications restantes sur appareil

Le navigateur de contrôle était indisponible dans cette session. Le rendu visuel et les interactions complètes n’ont pas été inspectés dans un navigateur automatisé. L’installation et la lecture effective hors connexion sur téléphone ou ordinateur restent à vérifier.

1. Ouvrir l’URL avec le compte propriétaire et parcourir la bibliothèque.
2. Ouvrir un chapitre, ajouter une note et un signet, puis exporter le carnet.
3. Installer via le bouton de l’application ou le menu du navigateur.
4. Attendre le message de préparation hors connexion, couper le réseau et relancer la PWA.
5. Lors d’une prochaine publication, utiliser « Recharger » puis « Mettre à jour » et vérifier la conservation des notes.

## Continuité de l’atelier

Les consignes du prompt maître et du fichier `AGENTS.md` demandent désormais une trace pour toute nouvelle production. Le mode d’emploi technique et les métadonnées sont documentés dans `livre-ln-ia/README.md`. Les nouvelles productions publiques vont dans `livre-ln-ia/productions/` et sont intégrées par `npm.cmd run build`.

Le dossier et le dépôt de l’ancien guide n’ont pas été modifiés. Le nouveau dépôt des sources se trouve uniquement dans `livre-ln-ia/` et appartient au nouveau Site.

Publication effectuée avec la compétence [Sites](C:/Users/Utilisateur/.codex/plugins/cache/openai-curated-remote/sites/1.1.7/skills/sites/SKILL.md).
