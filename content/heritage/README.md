# Guide Git pratique — LN-IA

**Version :** V1  
**Statut :** VALIDÉ POUR UTILISATION PÉDAGOGIQUE — 15/08/2026  
**Validation humaine :** Prof. Abderrahman El Hisse  
**Publication :** GitHub Pages  
**URL :** <https://elhisse-clprepas.github.io/guide-git-pratique/>  
**Dépôt :** <https://github.com/elhisse-CLPrepas/guide-git-pratique>

## Mission

Mini-site pédagogique statique destiné aux débutants qui utilisent Windows, VS Code, Git, GitHub et Codex. Le parcours part d’un mini-site V2 local et conduit jusqu’au contrôle d’une URL GitHub Pages.

## Source unique

`../GUIDE-SOURCE-DEBUTER-GIT-GITHUB-PAGES-CODEX-LN-IA-V1.md`

Le contenu pédagogique du mini-site est dérivé uniquement de ce guide validé.

## Fonctions

- modèle mental des cinq espaces Git ;
- checklist de préparation persistante ;
- dix commandes Git recherchables et copiables ;
- atelier guidé en quatorze étapes ;
- cinq prompts Codex copiables ;
- correspondance VS Code et terminal ;
- simulateur de chemins GitHub Pages ;
- diagnostic des erreurs fréquentes ;
- quiz de douze questions avec correction immédiate ;
- fiche de preuves imprimable.

Les données enregistrées dans `localStorage` restent sur l’appareil. Le site ne contient aucun formulaire d’envoi et ne collecte aucune information.

## Lancement local

Depuis le dossier `guide-git-pratique` :

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Si la commande `python` n’est pas reconnue :

```powershell
py -m http.server 8080 --bind 127.0.0.1
```

Ouvrir ensuite :

<http://localhost:8080/>

Arrêter le serveur avec `Ctrl + C`.

Le serveur HTTP est nécessaire pour charger les fichiers JSON. Un double-clic utilisant `file://` ne constitue pas un test fiable.

## Compatibilité GitHub Pages

- `index.html` se trouve à la racine ;
- tous les chemins internes sont relatifs ;
- `.nojekyll` est présent ;
- aucune fonction serveur n’est utilisée ;
- aucune PWA n’est activée dans cette V1 ;
- aucune dépendance externe n’est requise.

## Structure

```text
guide-git-pratique/
├── index.html
├── README.md
├── .gitignore
├── .nojekyll
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       ├── checklist.js
│       └── quiz.js
├── data/
│   ├── commandes.json
│   ├── erreurs.json
│   ├── etapes.json
│   ├── prompts.json
│   └── quiz.json
└── documents/
    └── fiche-preuves-imprimable.html
```

## Limites de cette version

- aucun compte utilisateur ;
- aucune base de données ;
- aucune collecte de données ;
- aucun manifeste ni service worker ;
- aucun commit, dépôt distant ou déploiement créé automatiquement.

## Validation et exploitation

Le pilote humain a validé le mini-site pour son utilisation pédagogique le 15 août 2026.

Pour chaque nouvelle version :

1. lancer le site avec un serveur local ;
2. parcourir toutes les sections ;
3. tester recherche, copie, checklist, étapes, simulateur et quiz ;
4. vérifier la fiche de preuves en mode impression ;
5. contrôler Console et Réseau dans le navigateur ;
6. obtenir une nouvelle validation humaine avant publication.
