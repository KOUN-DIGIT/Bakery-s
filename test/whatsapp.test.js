import test from 'node:test';
import assert from 'node:assert/strict';
import { bakeryWhatsAppNumber, whatsappUrl } from '../src/data/whatsapp.js';
import { createOrderMessage } from '../src/data/order.js';

test('le récapitulatif utilise le numéro WhatsApp de Bakery’s et encode le texte', () => {
  const url = new URL(whatsappUrl('Commande Bakery’s\n2 × Croissant'));
  assert.equal(url.hostname, 'wa.me');
  assert.equal(url.pathname, `/${bakeryWhatsAppNumber}`);
  assert.equal(url.searchParams.get('text'), 'Commande Bakery’s\n2 × Croissant');
});

test('le récapitulatif de commande inclut les quantités, le total et le retrait', () => {
  const message = createOrderMessage({
    items: [{ quantity: 2, name: 'Croissant pur beurre', price: 550 }],
    total: 1100,
    name: ' Awa Kouassi ',
    phone: ' 0700000000 ',
    pickup: ' 10 h ',
    note: ' Sans sucre glace ',
  });
  assert.match(message, /2 × Croissant pur beurre — 1 100 F CFA/);
  assert.match(message, /Total : 1 100 F CFA/);
  assert.match(message, /Nom : Awa Kouassi/);
  assert.match(message, /Retrait : Bakery’s, Galerie Santa Maria/);
  assert.match(message, /Heure souhaitée : 10 h/);
  assert.match(message, /Note : Sans sucre glace/);
});
