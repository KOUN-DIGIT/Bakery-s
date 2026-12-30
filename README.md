# Bakery’s — React

Site multipage React pour Bakery’s. Les quatre pages, leur contenu et leurs interactions sont des composants React. Le menu du jour présente les plats et tarifs en FCFA. Le panier persistant permet de choisir les produits et quantités ; la commande validée ouvre WhatsApp avec son récapitulatif, le total et les coordonnées de retrait.

## Démarrage

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

Les pages HTML minimales à la racine sont les points d’entrée Vite. Les composants partagés sont dans `src/components`, les pages dans `src/pages`, les données du menu dans `src/data` et la feuille de style dans `src/styles`. Les images publiques se trouvent dans `public/img/`.
