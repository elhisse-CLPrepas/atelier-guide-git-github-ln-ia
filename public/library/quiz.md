# Quiz : vérifier ses connaissances

Support hérité du mini-site pédagogique. Le guide interactif conserve ses exercices et corrections.

## Quelle différence existe entre Git et GitHub ?

**question**

Quelle différence existe entre Git et GitHub ?

**options**

[
  "Git gère les versions localement ; GitHub héberge et organise les dépôts en ligne.",
  "Git et GitHub sont exactement le même outil.",
  "GitHub fonctionne seulement hors ligne."
]

**correct**

0

**explication**

Git est le moteur de versionnement local ; GitHub fournit l’hébergement et la collaboration en ligne.

## Que crée réellement git init ?

**question**

Que crée réellement git init ?

**options**

[
  "Un compte GitHub",
  "Un sous-dossier interne .git contenant les données du dépôt",
  "Une page GitHub Pages"
]

**correct**

1

**explication**

git init transforme le dossier courant en dépôt local en créant .git.

## Pourquoi exécuter git status fréquemment ?

**question**

Pourquoi exécuter git status fréquemment ?

**options**

[
  "Pour publier automatiquement",
  "Pour connaître l’état réel des fichiers avant et après une action",
  "Pour effacer les modifications"
]

**correct**

1

**explication**

git status est une commande d’observation sans modification.

## Que place git add dans la zone de préparation ?

**question**

Que place git add dans la zone de préparation ?

**options**

[
  "Une copie précise de la version actuelle du fichier",
  "Le dépôt entier sur GitHub",
  "Un mot de passe"
]

**correct**

0

**explication**

Une modification après git add doit être ajoutée de nouveau pour mettre à jour la version préparée.

## Quelle différence existe entre git diff et git diff --staged ?

**question**

Quelle différence existe entre git diff et git diff --staged ?

**options**

[
  "Aucune",
  "Le premier montre le travail non indexé ; le second montre le prochain commit",
  "Le premier publie ; le second télécharge"
]

**correct**

1

**explication**

Ces deux vues permettent de contrôler deux espaces distincts.

## Qu’est-ce qu’un commit utile ?

**question**

Qu’est-ce qu’un commit utile ?

**options**

[
  "Un instantané cohérent lié à une intention",
  "Un regroupement automatique de tous les fichiers",
  "Une sauvegarde contenant des secrets"
]

**correct**

0

**explication**

Un commit limité est plus facile à comprendre, contrôler et restaurer.

## À quoi sert .gitignore ?

**question**

À quoi sert .gitignore ?

**options**

[
  "À exclure du suivi les fichiers inutiles, locaux ou sensibles",
  "À remplacer README.md",
  "À publier GitHub Pages"
]

**correct**

0

**explication**

Il doit être préparé avant un ajout global.

## Que représente origin ?

**question**

Que représente origin ?

**options**

[
  "La première branche",
  "Le nom conventionnel du dépôt distant principal",
  "Le dossier de travail"
]

**correct**

1

**explication**

L’URL réelle doit toujours être vérifiée avec git remote -v.

## Quelle différence existe entre git push et git pull ?

**question**

Quelle différence existe entre git push et git pull ?

**options**

[
  "push envoie les commits ; pull récupère et intègre les commits distants",
  "push supprime ; pull renomme",
  "Aucune"
]

**correct**

0

**explication**

La synchronisation doit rester contrôlée, surtout sur un projet partagé.

## Pourquoi /assets peut-il échouer sur un site de projet GitHub Pages ?

**question**

Pourquoi /assets peut-il échouer sur un site de projet GitHub Pages ?

**options**

[
  "Il vise la racine du domaine au lieu du sous-dossier du dépôt",
  "GitHub refuse toujours CSS",
  "Le navigateur ne comprend pas les dossiers"
]

**correct**

0

**explication**

Préférez ./assets pour rester compatible avec le sous-chemin du dépôt.

## Pourquoi index.html doit-il se trouver dans la source de publication ?

**question**

Pourquoi index.html doit-il se trouver dans la source de publication ?

**options**

[
  "Parce que GitHub Pages cherche ce point d’entrée",
  "Pour configurer l’identité Git",
  "Pour créer origin"
]

**correct**

0

**explication**

Sans point d’entrée dans main/(root), une erreur 404 est probable.

## Pourquoi contrôler les modifications produites avec Codex avant le commit ?

**question**

Pourquoi contrôler les modifications produites avec Codex avant le commit ?

**options**

[
  "Parce que l’humain reste responsable des fichiers et de la publication",
  "Parce que Codex ne peut jamais lire un fichier",
  "Pour éviter git status"
]

**correct**

0

**explication**

L’assistant propose ; l’humain lit le diff et décide.
