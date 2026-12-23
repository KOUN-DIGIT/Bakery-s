import { formatPrice } from './cart.js';

export function createOrderMessage({ items, total, name, phone, pickup, note }) {
  return [
    'Bonjour Bakery’s ! Je souhaite passer cette commande :',
    '',
    ...items.map((item) => `• ${item.quantity} × ${item.name} — ${formatPrice(item.price * item.quantity)}`),
    '',
    `Total : ${formatPrice(total)}`,
    '',
    `Nom : ${name.trim()}`,
    `Téléphone : ${phone.trim()}`,
    'Retrait : Bakery’s, Galerie Santa Maria, 2 Plateaux Aghien',
    pickup ? `Heure souhaitée : ${pickup.trim()}` : '',
    note ? `Note : ${note.trim()}` : '',
  ].filter(Boolean).join('\n');
}
