import { useState } from 'react';
import SiteLayout from '../components/SiteLayout.jsx';

export default function Voir() {
  const [sent, setSent] = useState(false);

  function sendMessage(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = `${data.get('prenom')} ${data.get('nom')}`.trim();
    const message = [`Bonjour Bakery’s ! Je suis ${name}.`, '', data.get('message'), '', `E-mail : ${data.get('email')}`, data.get('tel') ? `Tél. : ${data.get('tel')}` : ''].filter(Boolean).join('\n');
    window.open(`https://wa.me/2250103561604?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
    form.reset();
  }

  return (
    <SiteLayout>
      <section className="page-hero visit-hero section-wrap"><span className="eyebrow"><span className="eyebrow-dot" />On vous attend</span><h1>Venez<br /><em>nous voir.</em></h1><p>Bienvenue chez Bakery’s, le king du petit-déjeuner à Abidjan ! On vous attend aux 2 Plateaux Aghien pour un petit-déj ou un café entre amis.</p></section>
      <section className="location-section section-wrap"><div className="location-card"><span className="eyebrow">Bakery’s Abidjan</span><h2>Votre table<br />est <em>prête.</em></h2><div className="google-rating"><strong>4,3 <span>★</span></strong><span>139 avis Google</span></div><div className="location-divider" /><h3>Adresse</h3><p>Cocody / 2 Plateaux Aghien<br />Galerie Santa Maria</p><h3>Horaires</h3><dl className="opening-hours"><div><dt>Lundi – Samedi</dt><dd>7h00 – 22h00</dd></div><div><dt>Dimanche</dt><dd>8h00 – 22h00</dd></div></dl><div className="location-actions"><a className="button button-dark" href="https://www.google.com/maps/search/?api=1&query=Bakery%27s+Galerie+Santa+Maria+Abidjan" target="_blank" rel="noreferrer">Itinéraire <span>↗</span></a><a className="button button-outline" href="tel:+2250103561604">Appeler</a></div></div><div className="location-map"><iframe title="Plan d’accès à Bakery’s, Galerie Santa Maria, Abidjan" src="https://maps.google.com/maps?q=Bakery%27s%20Galerie%20Santa%20Maria%20Abidjan&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-image-link" href="https://www.google.com/maps/search/?api=1&query=Bakery%27s+Galerie+Santa+Maria+Abidjan" target="_blank" rel="noreferrer"><img src="/img/bakerys-locations.png" alt="Carte des quartiers et points de vente Bakery’s à Abidjan" loading="lazy" /><span>Explorer Abidjan <b>↗</b></span></a></div></section>
      <section className="contact-section section-wrap" id="contact"><div className="contact-intro"><span className="eyebrow">Un mot, une question ?</span><h2>On est<br /><em>à l’écoute.</em></h2><p>Pour les commandes spéciales, vos questions ou vos retours, nous sommes à votre écoute.</p><div className="direct-contact"><a href="https://wa.me/2250103561604" target="_blank" rel="noreferrer"><span className="direct-icon">↗</span><span><small>WhatsApp</small><strong>Écrivez-nous directement</strong></span></a><a href="mailto:bakerys.abidjan@yahoo.com"><span className="direct-icon">@</span><span><small>E-mail</small><strong>bakerys.abidjan@yahoo.com</strong></span></a></div></div><form className="contact-form" onSubmit={sendMessage}><span className="eyebrow">Votre message</span><div className="form-row"><label>Prénom <b>*</b><input type="text" name="prenom" autoComplete="given-name" required /></label><label>Nom <b>*</b><input type="text" name="nom" autoComplete="family-name" required /></label></div><label>E-mail <b>*</b><input type="email" name="email" autoComplete="email" required /></label><label>Téléphone<input type="tel" name="tel" autoComplete="tel" /></label><label>Message <b>*</b><textarea name="message" rows="5" required /></label><button className="button button-dark" type="submit">Envoyer sur WhatsApp <span>↗</span></button><p className="form-status" role="status">{sent ? 'Merci ! Envoyez le message qui vient de s’ouvrir dans WhatsApp pour nous l’adresser.' : ''}</p></form></section>
    </SiteLayout>
  );
}
