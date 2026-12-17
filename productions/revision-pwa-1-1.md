---
visibility: public
axis: preuves
status: Révision 1.1
date: 2026-12-17
description: Examiner les fondations de la PWA et fiabiliser la lecture, les données locales et la navigation.
---
# Observer, vérifier et corriger la PWA

## Demande et méthode

Après la réussite du premier déploiement, le Professeur a demandé de parcourir, observer, vérifier et corriger la PWA pour en consolider les fondations. La révision 1.1 conserve l’identité LN-IA et les contenus tout en corrigeant des défauts identifiés dans le code.

Le navigateur intégré était indisponible dans cette session : aucune nouvelle inspection visuelle automatisée n’est revendiquée. La validation visuelle précédente provient du Professeur. La présente révision repose sur la lecture du code, des tests de régression et le contrôle HTTP des contenus publiés.

## Défauts identifiés et corrections

- **Lecture terminée** : le défilement pouvait écraser la valeur de « Marquer comme lu ». Un état de lecture terminée distinct maintient désormais cette validation, y compris après import d’un ancien carnet.
- **Changement de page** : une restauration différée du défilement pouvait rester active après fermeture d’un chapitre. Les actions différées et écouteurs sont maintenant annulés ; les chargements de chapitres sont identifiés pour écarter les réponses devenues obsolètes.
- **Signets masqués** : le filtre d’un autre axe pouvait donner l’impression qu’une sélection était vide. L’entrée dans les signets commence maintenant avec tous les axes et sans ancienne recherche.
- **Navigation** : les axes, signets et carnet ont leur propre adresse dans l’application, restaurable au rechargement et avec les boutons du navigateur. Un chapitre inexistant ramène à une bibliothèque utilisable.
- **Données locales** : les champs d’un carnet sont normalisés à la lecture, afin qu’une valeur mal formée ne bloque pas l’interface. Les notes, signets et progressions valides des anciens carnets sont conservés.
- **Recherche** : une saisie sans accents retrouve les textes accentués.

## Présentation et accessibilité

Les commandes principales du lecteur et les signets ont une cible de 44 pixels. La barre de progression reste attachée à la barre d’outils lorsque celle-ci passe sur plusieurs lignes. Le dialogue d’installation possède un titre accessible, le changement de thème annonce son état et les filtres indiquent leur sélection.

L’édition affichée provient du catalogue, lui-même aligné sur la version des sources. Une PWA ouverte en mode autonome indique que l’application est installée.

## Vérifications

L’audit de la version initiale publiée a contrôlé 35 ressources, les cinq axes et l’intégrité SHA-256 de ses 19 chapitres. Les nouveaux tests couvrent la persistance des lectures terminées, la compatibilité des carnets, les champs invalides, la recherche sans accents, les signets vides, le tri et les routes de navigation.

Le script `scripts/audit-live.mjs` vérifie l’accueil, les ressources compilées, les icônes, le manifeste, le service worker, tous les chapitres et le guide. Une édition attendue peut être fournie pour distinguer la version nouvellement publiée d’une ancienne réponse mise en cache.

## Ce qui reste à observer sur appareil

Après publication, appliquer « Mettre à jour », puis vérifier les boutons Retour/Suivant du navigateur, un chapitre marqué comme lu, le retour aux signets et le carnet. Exporter le carnet avant un test volontaire de données corrompues. Le contrôle sur écran mobile, l’installation et la lecture réelle hors connexion restent des vérifications sur appareil.
