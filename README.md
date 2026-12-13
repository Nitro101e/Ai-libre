# IA Libre 18+ — démarrage

Cette application est une base web responsive avec une interface de conversation et des panneaux Images/Vidéos.

## Important

- Le projet ne contient pas de modèle IA ni de moteur de génération d'images/vidéos.
- Les routes Images et Vidéos sont des points d'intégration à compléter avec les API d'un fournisseur qui autorise explicitement les contenus visés.
- Les fournisseurs imposent leurs propres conditions et restrictions.
- N'utilise que des personnages fictifs adultes ou des personnes ayant donné leur consentement.
- Ne mets jamais une clé API dans `public/` ou dans GitHub Pages.

## Lancer sur un ordinateur

1. Installe Node.js 20 ou plus récent.
2. Décompresse le projet.
3. Dans le dossier du projet, lance `npm install`.
4. Copie `.env.example` vers `.env` et remplis les paramètres d'un fournisseur IA compatible.
5. Lance `npm start`.
6. Ouvre `http://localhost:3000`.

## Hébergement

GitHub Pages ne peut héberger que le front-end statique et ne peut pas protéger les clés API. Pour utiliser les routes `/api/...`, déploie le projet complet sur un hébergeur Node.js (par exemple un service d'hébergement d'applications) et configure les variables d'environnement dans son tableau de bord.

## Brancher un fournisseur

La route `/api/chat` utilise un format de type Chat Completions. Vérifie la documentation de ton fournisseur : les formats de requête et de réponse peuvent différer.

Les routes `/api/image` et `/api/video` retournent volontairement une erreur 501 tant qu'un adaptateur spécifique au fournisseur n'a pas été écrit. Cela évite de prétendre que la génération fonctionne alors qu'aucun moteur n'est connecté.
