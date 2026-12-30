import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { featured, products } from '../src/data/menu.js';
import { formatPrice } from '../src/data/cart.js';

test('les produits du menu ont un identifiant unique et un prix entier positif en F CFA', () => {
  const ids = products.map((product) => product.id);
  assert.equal(new Set(ids).size, products.length);
  assert.ok(products.every((product) => Number.isInteger(product.price) && product.price > 0));
});

test('chaque photo de produit existe dans les ressources publiques', () => {
  for (const product of [...products, ...featured]) {
    assert.ok(existsSync(new URL(`../public/img/${product.image}`, import.meta.url)), `image introuvable : ${product.image}`);
  }
});

test('les produits vedettes partagent leur identifiant panier avec la carte', () => {
  for (const item of featured) assert.ok(products.some((product) => product.id === item.id), `${item.name} n’a pas de produit correspondant`);
});

test('le menu du jour correspond aux cinq plats et prix Bakery’s en FCFA', () => {
  const dailyMenu = products.filter((product) => product.sectionId === 'petit-dejeuner-king');
  assert.deepEqual(dailyMenu.map(({ name, price }) => [name, price]), [
    ['Menu Vallon', 8500],
    ['Alloco œuf', 2000],
    ['Menu 225 · bouillie de mil', 3000],
    ['Double Croq Madame', 5000],
    ['Crêpe Nutella', 3000],
  ]);
});

test('le total s’affiche en francs CFA sans décimales', () => {
  assert.equal(formatPrice(1500), '1 500 F CFA');
});
