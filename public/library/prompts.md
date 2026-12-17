# Les prompts de collaboration

Support hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.

## Audit avant Git

**numero**

1

**contenu**

Tu agis comme agent de contrôle du mini-site V2 ouvert dans VS Code.

Objectif : préparer ce projet pour Git et GitHub Pages sans modifier le contenu pédagogique.

Vérifie :
- la présence de index.html à la racine
- les chemins HTML, CSS, JavaScript, images et JSON
- l’usage de chemins relatifs compatibles avec un site de projet GitHub Pages
- l’absence de PHP ou de dépendance serveur
- la présence et la cohérence de README.md
- la présence et la qualité de .gitignore
- la présence de .nojekyll si elle est utile
- le manifeste et le service worker si le projet est une PWA
- l’absence de secret, jeton, mot de passe ou fichier .env versionné

Commence par un audit en lecture seule.
Classe les résultats en : conforme, à corriger, décision humaine.
N’exécute aucun push et ne modifie aucun dépôt distant.

## Préparation contrôlée du dépôt local

**numero**

2

**contenu**

À partir de l’audit validé, prépare le mini-site pour son premier dépôt Git.

Règles :
- conserve les fichiers et contenus existants
- limite les changements aux corrections validées
- crée ou complète README.md, .gitignore et .nojekyll si nécessaire
- utilise des chemins relatifs compatibles avec GitHub Pages
- n’ajoute aucun secret
- ne supprime aucun fichier sans mon accord
- n’exécute aucune commande distante

Après les changements :
1. affiche la liste des fichiers modifiés
2. montre le diff utile
3. teste le mini-site localement
4. propose trois commits cohérents
5. arrête-toi au statut PRÊT POUR VALIDATION HUMAINE

## Initialisation Git assistée

**numero**

3

**contenu**

Le contenu local a été validé.

Guide-moi puis exécute seulement les commandes Git locales nécessaires pour :
- vérifier la version de Git
- vérifier le dossier courant
- détecter si un dépôt Git existe déjà
- initialiser le dépôt seulement s’il n’existe pas
- utiliser main comme branche principale
- contrôler .gitignore
- afficher git status
- préparer des commits séparés et cohérents
- afficher git diff --staged avant chaque commit
- afficher git log --oneline à la fin

Ne configure pas de dépôt distant.
Ne lance aucun push.
Signale toute décision que je dois confirmer.

## Publication GitHub et Pages

**numero**

4

**contenu**

Le dépôt local et les commits sont validés.

Objectif : publier ce mini-site V2 dans le dépôt GitHub suivant :
https://github.com/VOTRE-IDENTIFIANT/mini-site-v2

Avant toute action distante :
- exécute git status
- vérifie que la branche active est main
- vérifie que le dépôt de destination est exactement celui indiqué
- vérifie git remote -v
- signale si origin existe déjà avec une autre URL
- vérifie l’absence de secret et de fichier .env suivi

Présente ensuite les commandes nécessaires.
Attends mon accord avant git push.

Après mon accord :
- pousse main vers origin
- vérifie le résultat
- indique le chemin manuel exact Settings > Pages > Deploy from a branch > main > /(root)
- fournis l’URL GitHub Pages attendue
- fournis une checklist de contrôle après publication

Ne crée aucun jeton.
Ne demande jamais qu’un mot de passe ou un jeton soit collé dans le chat.

## Revue avant commit

**numero**

5

**contenu**

Examine les changements Git non validés.

Contrôle en priorité :
- erreurs HTML, CSS et JavaScript
- chemins cassés sur GitHub Pages
- données sensibles
- fichiers inutiles
- régression mobile
- régression PWA
- cohérence avec l’intention du commit

Ne modifie rien.
Présente les constats par niveau de priorité avec le fichier concerné et une correction précise.
