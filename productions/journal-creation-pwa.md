---
visibility: public
axis: pratique
status: Édition initiale
date: 2026-12-17
description: La transformation du dossier autonome en bibliothèque PWA LN-IA, avec sources et choix de conception.
---
# Construire le livre vivant LN-IA

## Demande de départ

Enregistrer, documenter et publier les productions de cet atelier sous la forme d’un livre web à plusieurs axes, installable et rechargeable, construit avec Vite et l’identité LN-IA.

## Ce qui est construit

Une bibliothèque avec cinq axes, une recherche sur les titres et le contenu, un lecteur Markdown, un sommaire, des signets, des notes, des réglages de lecture et un carnet exportable. Le logo LN-IA provient des ressources locales.

Le guide interactif initial est conservé dans un espace de référence. Les documents historiques sont étiquetés pour distinguer les preuves de l’ancien projet des travaux de cet atelier.

## Choix techniques

- Vite compile l’interface et sépare le chargement du lecteur.
- Un script produit le catalogue et une empreinte SHA-256 par document.
- Markdown conserve des productions lisibles et modifiables dans Codex ou VS Code.
- DOMPurify assainit le HTML du lecteur.
- Le manifeste et le service worker permettent l’installation et le cache hors connexion.
- Les notes, signets et positions de lecture restent sur l’appareil ; un export JSON permet leur sauvegarde.

## Références techniques

- [Guide officiel Vite](https://vite.dev/guide/)
- [Gestion des mises à jour Vite PWA](https://vite-pwa-org.netlify.app/guide/prompt-for-update)

## Vérification et preuve

La compilation de production a réussi. Le contrôle automatisé vérifie l’intégrité des 15 chapitres, les cinq axes, les icônes, le manifeste et la présence des documents dans le précache de 43 ressources. Deux tests vérifient la fusion du carnet importé et le refus d’un carnet invalide. Le serveur local répond avec un statut HTTP 200.

Le navigateur de contrôle étant indisponible dans cette session, la vérification visuelle, l’installation sur téléphone et la lecture effective hors connexion sur cet appareil restent à effectuer. Le rapport de livraison conservé à la racine de l’atelier indique séparément le résultat réel du déploiement.
