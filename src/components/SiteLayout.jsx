import { useState } from 'react';
import { useCart } from './CartContext.jsx';

const links = [
  { href: '/index.html', label: 'Accueil' },
  { href: '/histoire.html', label: 'Notre histoire' },
  { href: '/carte.html', label: 'La carte' },
  { href: '/voir.html', label: 'Nous voir' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const current = window.location.pathname;

  return (
    <header className="site-header">
      <a className="brand" href="/index.html" aria-label="Bakery’s, accueil">
        <img src="/img/logo-bakerys.png" width="58" height="58" alt="" />
        <span>Bakery’s</span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-navigation" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span /><span />
      </button>
      <nav id="site-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Navigation principale">
        {links.map(({ href, label }) => (
          <a key={href} href={href} aria-current={current === href || (current === '/' && href === '/index.html') ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-cart" href="/commande.html" aria-label={`Panier, ${count} article${count === 1 ? '' : 's'}`} onClick={() => setMenuOpen(false)}>Panier <span className="cart-count">{count}</span></a>
        <a className="nav-cta" href="/voir.html#contact">Nous écrire <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}

export function AddToCartButton({ product, className = '' }) {
  const { addItem } = useCart();
  return <button className={`add-to-cart ${className}`} type="button" onClick={() => addItem(product)} aria-label={`Ajouter ${product.name} au panier`}>Ajouter <span aria-hidden="true">+</span></button>;
}

export function Footer() {
  const [phone, setPhone] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [consent, setConsent] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  function subscribe(event) {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setNewsletterError('Entrez un numéro WhatsApp valide.');
      return;
    }
    if (!consent) return;
    const message = `Bonjour Bakery’s ! Je souhaite recevoir la newsletter sur WhatsApp. Mon numéro : ${phone.trim()}`;
    window.open(`https://wa.me/2250103561604?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSubscribed(true);
  }

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/img/logo-bakerys.png" width="76" height="76" alt="" loading="lazy" />
          <div><strong>Bakery’s</strong><p>Le king du petit-déjeuner, à Abidjan.</p></div>
        </div>
        <div className="footer-links">
          <div><h2>Le site</h2>{links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
          <div><h2>Nous écrire</h2><a href="mailto:bakerys.abidjan@yahoo.com">bakerys.abidjan@yahoo.com</a><a href="tel:+2250103561604">+225 01 03 56 16 04</a></div>
          <div><h2>Nous suivre</h2><a href="https://www.instagram.com/bakerys_abidjan/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.facebook.com/karinedalli" target="_blank" rel="noreferrer">Facebook ↗</a><a href="https://www.tiktok.com/@bakerys_abidjan" target="_blank" rel="noreferrer">TikTok ↗</a></div>
        </div>
      </div>
      <div className="newsletter">
        <div><span className="eyebrow">Une bonne nouvelle de temps en temps</span><h2>La newsletter du fournil</h2><p>Recevez nos nouveautés et petites douceurs sur WhatsApp.</p></div>
        <form onSubmit={subscribe}>
          <label className="sr-only" htmlFor="newsletter-phone">Votre numéro WhatsApp</label>
          <div className="newsletter-controls"><input id="newsletter-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Votre numéro WhatsApp" value={phone} onChange={(event) => { setPhone(event.target.value); setNewsletterError(''); }} required minLength={8} aria-describedby="newsletter-status" /><button type="submit">S’inscrire <span aria-hidden="true">↗</span></button></div>
          <label className="consent"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required />J’accepte de recevoir les nouvelles de Bakery’s sur WhatsApp.</label>
          <p className="form-status" id="newsletter-status" role="status">{newsletterError || (subscribed ? 'Merci ! Envoyez le message WhatsApp qui vient de s’ouvrir pour confirmer votre inscription.' : '')}</p>
        </form>
      </div>
      <div className="footer-bottom"><span>© 2026 Bakery’s · Abidjan</span><span>Fait avec amour, et un peu de farine.</span></div>
    </footer>
  );
}

export default function SiteLayout({ children }) {
  return <><a className="skip-link" href="#contenu">Aller au contenu</a><Header /><main id="contenu">{children}</main><Footer /></>;
}
