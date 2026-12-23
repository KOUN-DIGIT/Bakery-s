export const bakeryWhatsAppNumber = '2250103561604';

export function whatsappUrl(message) {
  return `https://wa.me/${bakeryWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
