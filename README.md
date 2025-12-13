# Projet React - Application de recettes

Application web de recettes de cuisine utilisant l'API Tasty.

## Installation

```bash
npm install
```

## Configuration

Créer un fichier `.env` à la racine avec votre clé API:

```
VITE_TASTY_API_KEY=votre_cle_api_ici
```

Pour obtenir une clé API:
1. Aller sur https://rapidapi.com/apidojo/api/tasty
2. Créer un compte
3. S'abonner à l'API (gratuit)
4. Copier la clé

## Démarrage

```bash
npm run dev
```

L'application sera accessible sur http://localhost:5173

## Identifiants

Username: `student`
Password: `cuisine2025`

## Fonctionnalités

- Connexion utilisateur
- Liste de recettes
- Recherche de recettes
- Détails des recettes
- Favoris (sauvegardés dans le localStorage)
- Déconnexion

## Technologies

- React 19
- TypeScript
- Vite
- React Router DOM
- Tasty API (RapidAPI)

## Structure

```
src/
├── components/     Composants réutilisables
├── pages/          Pages de l'application
├── context/        Context pour l'auth
├── hooks/          Custom hooks
├── services/       Appels API
└── types/          Types TypeScript
```

## Commandes

- `npm run dev` - Lancer le serveur de développement
- `npm run build` - Compiler pour la production
- `npm run preview` - Prévisualiser le build
- `npm run lint` - Vérifier le code

## Notes

- L'API gratuite est limitée à 500 requêtes par mois
- Les favoris sont stockés en localStorage
- L'application est en anglais (requis par le projet)
