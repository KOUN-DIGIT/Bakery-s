import { useState } from 'react';
import SiteLayout from '../components/SiteLayout.jsx';
import { formatPrice, useCart } from '../components/CartContext.jsx';
import { createOrderMessage } from '../data/order.js';
import { whatsappUrl } from '../data/whatsapp.js';

export default function Commande() {
  const { items, total, setQuantity, removeItem } = useCart();
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [phoneError, setPhoneError] = useState('');

  function sendOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || items.length === 0) return;
    const formData = new FormData(form);
    const customerName = String(formData.get('name')).trim();
    const phone = String(formData.get('phone')).trim();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setPhoneError('Vérifie ton numéro de téléphone.');
      return;
    }
    setPhoneError('');
    const message = createOrderMessage({ items, total, name: customerName, phone, pickup: String(formData.get('pickup') || ''), note: String(formData.get('note') || '') });
    const url = whatsappUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmittedUrl(url);
  }

  return (
    <SiteLayout>
      <section className="order-page section-wrap">
        <div className="order-heading"><span className="eyebrow"><span className="eyebrow-dot" />À emporter au fournil</span><h1>Votre<br /><em>commande.</em></h1><p>Vérifiez votre panier, indiquez vos coordonnées, puis envoyez votre commande à Bakery’s sur WhatsApp.</p></div>
        {items.length === 0 ? (
          <div className="cart-empty"><span className="empty-icon" aria-hidden="true">♡</span><h2>Votre panier attend sa première gourmandise.</h2><p>Choisissez un produit dans la carte pour commencer votre commande.</p><a className="button button-dark" href="/carte.html">Découvrir la carte <span>↗</span></a></div>
        ) : (
          <div className="order-grid">
            <section className="cart-panel" aria-labelledby="cart-title"><div className="cart-panel-heading"><h2 id="cart-title">Votre panier</h2><span>{items.length} produit{items.length === 1 ? '' : 's'}</span></div>
              <div className="cart-items">{items.map((item) => <article className="cart-item" key={item.id}><div className="cart-product-image">{item.image ? <img src={`/img/${item.image}`} alt="" /> : <span aria-hidden="true">✳</span>}</div><div className="cart-product-info"><h3>{item.name}</h3><p>{formatPrice(item.price)} l’unité</p><div className="quantity-control"><button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={`Retirer une quantité de ${item.name}`}>−</button><span aria-live="polite">{item.quantity}</span><button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`Ajouter une quantité de ${item.name}`}>+</button></div></div><div className="cart-item-total"><strong>{formatPrice(item.price * item.quantity)}</strong><button type="button" className="remove-item" onClick={() => removeItem(item.id)}>Retirer</button></div></article>)}</div>
              <a className="cart-continue" href="/carte.html">← Continuer mes achats</a>
              <div className="cart-total"><span>Total estimé</span><strong>{formatPrice(total)}</strong></div>
            </section>
            <form className="checkout-panel" onSubmit={sendOrder}><span className="eyebrow">On prépare ça pour toi</span><h2>Retrait en boutique</h2><p className="checkout-address">Bakery’s · Galerie Santa Maria<br />Cocody / 2 Plateaux Aghien</p><label>Nom complet <b>*</b><input name="name" type="text" autoComplete="name" required /></label><label>Téléphone WhatsApp <b>*</b><input name="phone" type="tel" inputMode="tel" autoComplete="tel" minLength={8} required onChange={() => setPhoneError('')} />{phoneError && <span className="input-error" role="alert">{phoneError}</span>}</label><label>Heure de retrait souhaitée<input name="pickup" type="text" placeholder="Ex. aujourd’hui vers 10 h" /></label><label>Une précision pour le fournil ?<textarea name="note" rows="3" /></label><button className="button button-dark checkout-submit" type="submit">Envoyer la commande <span>↗</span></button><p className="checkout-note">La commande sera confirmée par Bakery’s dans WhatsApp.</p>{submittedUrl && <p className="checkout-success" role="status">WhatsApp s’est ouvert. Si besoin, <a href={submittedUrl} target="_blank" rel="noreferrer">reprends ta commande ici</a>.</p>}</form>
          </div>
        )}
      </section>
    </SiteLayout>
  );
}
