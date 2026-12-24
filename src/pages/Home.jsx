import { useState } from 'react';
import SiteLayout, { AddToCartButton } from '../components/SiteLayout.jsx';
import { formatPrice } from '../components/CartContext.jsx';
import PhotoGallery from '../components/PhotoGallery.jsx';
import { featured } from '../data/menu.js';

const reviews = [
  { quote: 'Un lieu vraiment magique. Les pâtisseries sont incroyables et l’équipe est comme une famille. C’est exactement ce qu’il manquait au quartier.', name: 'Alex Martin' },
  { quote: 'Le meilleur croissant aux amandes que j’aie goûté ! On sent la qualité et l’amour dans tout ce qu’ils préparent.', name: 'Délia Garnier' },
  { quote: 'Mon adresse préférée, sans hésiter. L’ambiance est aussi chaleureuse que leur café et leur pain.', name: 'Lila Renaud' },
];
const homePhotos = [
  { src: '/img/2.png', alt: 'Une préparation au fournil' },
  { src: '/img/4.png', alt: 'La salle de Bakery’s' },
  { src: '/img/10.png', alt: 'Une boisson préparée chez Bakery’s' },
  { src: '/img/14.png', alt: 'Un moment de vie au café' },
];

function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const review = reviews[active];
  const move = (step) => setActive((index) => (index + step + reviews.length) % reviews.length);
  return <div className="review-card" aria-live="polite"><span className="review-mark" aria-hidden="true">“</span><blockquote>{review.quote}</blockquote><p className="review-name">{review.name}</p><div className="review-controls"><button type="button" aria-label="Avis précédent" onClick={() => move(-1)}>←</button><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(reviews.length).padStart(2, '0')}</span><button type="button" aria-label="Avis suivant" onClick={() => move(1)}>→</button></div></div>;
}

function HomeGallery() {
  return (
    <section className="home-gallery section-wrap" aria-labelledby="home-gallery-title">
      <div className="section-heading"><div><span className="eyebrow">La vie chez Bakery’s</span><h2 id="home-gallery-title">Quelques beaux<br /><em>moments.</em></h2></div><p>Le fournil, les rencontres et nos petits matins à Abidjan.</p></div>
      <PhotoGallery photos={homePhotos} label="Galerie Bakery’s" />
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <section className="home-hero section-wrap">
        <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" />Abidjan · 2 Plateaux Aghien</span><h1>Le king du<br /><em>petit-déjeuner.</em></h1><p>Du bon pain, des viennoiseries dorées et un café pour prendre le temps. Le matin commence bien chez Bakery’s.</p><div className="hero-actions"><a className="button button-dark" href="/carte.html">Voir la carte <span>↗</span></a><a className="text-link" href="/voir.html">Nous trouver <span>→</span></a></div></div>
        <div className="hero-visual"><div className="hero-image-frame"><img src="/img/menu1.jpg" alt="Viennoiseries et pains préparés chaque matin chez Bakery’s" fetchPriority="high" /></div><div className="hero-stamp"><span>FAIT</span><strong>avec<br />amour</strong><span>À ABIDJAN</span></div><div className="hero-caption"><span>01 — Tout droit de nos fours</span><span>Chaque matin, dès 7 h</span></div></div>
      </section>
      <div className="ticker" aria-label="Boulangerie artisanale, bon café, bonne compagnie"><div className="ticker-track">BOULANGERIE ARTISANALE <span>✳</span> BON CAFÉ <span>✳</span> BONNE COMPAGNIE <span>✳</span> ABIDJAN <span>✳</span> BOULANGERIE ARTISANALE <span>✳</span> BON CAFÉ <span>✳</span> BONNE COMPAGNIE <span>✳</span> ABIDJAN <span>✳</span></div></div>
      <section className="section-wrap featured-section"><div className="section-heading"><div><span className="eyebrow">À goûter sans tarder</span><h2>Tout droit de<br /><em>nos fours.</em></h2></div><a className="text-link" href="/carte.html">Tout le menu <span>↗</span></a></div><div className="featured-grid">{featured.map((item, index) => <article className={`featured-card featured-card-${index + 1}`} key={item.id}><div className="featured-photo"><img src={`/img/${item.image}`} alt={item.alt} loading="lazy" /><span className="card-index">0{index + 1}</span></div><div className="featured-card-copy"><h3>{item.name}</h3><span>{formatPrice(item.price)}</span></div><AddToCartButton product={item} /></article>)}</div></section>
      <section className="home-story"><div className="story-image"><img src="/img/3.png" alt="Petit-déjeuner préparé chez Bakery’s" loading="lazy" /><span className="image-note">Le goût des choses simples</span></div><div className="story-copy"><span className="eyebrow">Depuis 2018 · à Abidjan</span><h2>Tradition<br />et <em>fraîcheur.</em></h2><p>Pour nous, les plus belles choses de la vie sont simples, chaleureuses et faites à la main. Avec des recettes transmises depuis trois générations et les meilleurs ingrédients locaux, nous préparons pains et pâtisseries comme à la maison.</p><a className="button button-outline" href="/histoire.html">Notre histoire <span>↗</span></a></div></section>
      <section className="reviews-section section-wrap"><div className="reviews-intro"><span className="eyebrow">Les mots du quartier</span><h2>L’avis du<br /><em>quartier.</em></h2><p>On est très contents de vous retrouver autour d’un bon café.</p><div className="rating"><strong>4,3</strong><span><span aria-label="5 étoiles">★★★★★</span><small>sur Google</small></span></div></div><ReviewCarousel /></section>
      <HomeGallery />
      <section className="home-visit"><div className="visit-image"><img src="/img/4.png" alt="L’intérieur chaleureux de Bakery’s à Abidjan" loading="lazy" /></div><div className="visit-copy"><span className="eyebrow">On vous garde une place</span><h2>À très vite<br /><em>au café.</em></h2><p>Retrouvez-nous aux 2 Plateaux Aghien pour un petit-déjeuner ou un café entre amis.</p><a className="button button-cream" href="/voir.html">Nous trouver <span>↗</span></a></div></section>
    </SiteLayout>
  );
}
