# Bibliothèque — TP TypeScript & React M2

Application de gestion de bibliothèque construite avec React et TypeScript.

## Stack

- React 18
- TypeScript
- Vite

## Fonctionnalités

- Ajouter un livre (titre, auteur)
- Filtrer les livres par titre
- Changer le statut d'un livre (disponible / emprunté)
- Voir les détails d'un livre

## Installation

```bash
npm install
npm run dev
```

## Structure

```
src/
├── types/
│   └── book.ts
├── components/
│   ├── BookItem.tsx
│   ├── BookList.tsx
│   ├── BookForm.tsx
│   └── GenericList.tsx
└── App.tsx
```