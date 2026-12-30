import { useState } from 'react';
import SiteLayout, { AddToCartButton } from '../components/SiteLayout.jsx';
import { formatPrice } from '../components/CartContext.jsx';
import PhotoGrid from '../components/PhotoGrid.jsx';
import { featured } from '../data/menu.js';

const testimonials = [
  { image: 'temoignages1.png', alt: 'Témoignage de Sarah Dem : elle remercie Bakery’s pour l’amour mis dans ses plats.' },
  { image: 'temoignages2.png', alt: 'Message de soutien : Bakery’s est une référence du petit-déjeuner en Côte d’Ivoire.' },
  { image: 'temoignages3.png', alt: 'Avis clients saluant les petits-déjeuners, le service et la qualité Bakery’s.' },
  { image: 'temoignages4.png', alt: 'Avis clients sur les petits-déjeuners, les goûters et le croque-madame Bakery’s.' },
  { image: 'temoignages5.jpg', alt: 'Témoignage client sur Bakery’s et ses petits-déjeuners.' },
  { image: 'temoignages6.jpg', alt: 'Avis client présentant Bakery’s comme une référence du petit-déjeuner.' },
  { image: 'temoignages7.jpg', alt: 'Avis clients sur plusieurs plats de Bakery’s.' },
  { image: 'temoignages8.jpg', alt: 'Avis client sur les crêpes Bakery’s.' },
];
const homePhotoGroups = [
  { label: 'Le petit-déjeuner', photos: [{ image: 'petit-dej-plateau.jpg', alt: 'Petit-déjeuner Bakery’s servi sur plateau' }, { image: 'petit-dej-omelette.jpg', alt: 'Formule petit-déjeuner avec omelette et jus' }, { image: 'petit-dej-alloco.jpg', alt: 'Alloco et œuf servis chez Bakery’s' }, { image: 'harouna-box.jpg', alt: 'Une formule du petit-déjeuner Bakery’s' }] },
  { label: 'Nos gourmandises', photos: [{ image: 'baguette-cake-jus.jpg', alt: 'Baguette gratinée, part de cake marbré et jus d’orange' }, { image: 'croque-frites.jpg', alt: 'Croque Madame et frites Bakery’s' }, { image: 'crepes-riz.jpg', alt: 'Crêpes préparées chez Bakery’s' }, { image: 'frappe-oreo.jpg', alt: 'Frappé chocolat Bakery’s à la chantilly et aux éclats de biscuit' }] },
  { label: 'La salle', photos: [{ image: 'salle-le-king.jpg', alt: 'Le néon Le King du petit déjeuner au-dessus des banquettes' }, { image: 'salle-comptoir.jpg', alt: 'Comptoir et vitrine à viennoiseries' }, { image: 'salle-rotin.jpg', alt: 'Les fauteuils en rotin dans la salle Bakery’s' }, { image: 'salle-banquettes-roses.jpg', alt: 'Les banquettes roses de Bakery’s' }] },
  { label: 'À partager', photos: [{ image: 'buffet-traiteur.jpg', alt: 'Un buffet traiteur préparé par Bakery’s' }, { image: 'spaghetti-sauce.jpg', alt: 'Un plat de spaghetti préparé chez Bakery’s' }, { image: 'petit-dej-plateau.jpg', alt: 'Petit-déjeuner Bakery’s servi sur plateau' }, { image: 'baguette-cake-jus.jpg', alt: 'Formule Bakery’s avec baguette gratinée, cake et jus' }] },
];

function ReviewCarousel() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const move = (step) => setActive((index) => (index + step + testimonials.length) % testimonials.length);
  return <div className="review-card review-image-card" aria-live="polite"><img src={`/img/${testimonial.image}`} alt={testimonial.alt} /><div className="review-controls"><button type="button" aria-label="Avis précédent" onClick={() => move(-1)}>←</button><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(testimonials.length).padStart(2, '0')}</span><button type="button" aria-label="Avis suivant" onClick={() => move(1)}>→</button></div></div>;
}

function HomeGallery() {
  return (
    <section className="home-gallery section-wrap" aria-labelledby="home-gallery-title">
      <div className="section-heading"><div><span className="eyebrow">La vie chez Bakery’s</span><h2 id="home-gallery-title">Quelques beaux<br /><em>moments.</em></h2></div><p>Le fournil, les rencontres et nos petits matins à Abidjan.</p></div>
      <PhotoGrid groups={homePhotoGroups} />
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <section className="home-hero section-wrap">
        <div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot" />Abidjan · 2 Plateaux Aghien</span><h1>Le king du<br /><em>petit-déjeuner.</em></h1><p>Du bon pain, des viennoiseries dorées et un café pour prendre le temps. Le matin commence bien chez Bakery’s.</p><div className="hero-actions"><a className="button button-dark" href="/carte.html">Voir la carte <span>↗</span></a><a className="text-link" href="/voir.html">Nous trouver <span>→</span></a></div></div>
        <div className="hero-visual"><div className="hero-image-frame"><img src="/img/baguette-cake-jus.jpg" alt="Formule Bakery’s : baguette gratinée, part de cake marbré et jus d’orange" fetchPriority="high" /></div><div className="hero-stamp"><span>FAIT</span><strong>avec<br />amour</strong><span>À ABIDJAN</span></div><div className="hero-caption"><span>01 — Le King du petit-déjeuner</span><span>Chaque matin, dès 7 h</span></div></div>
      </section>
      <div className="ticker" aria-label="Boulangerie artisanale, bon café, bonne compagnie"><div className="ticker-track">BOULANGERIE ARTISANALE <span>✳</span> BON CAFÉ <span>✳</span> BONNE COMPAGNIE <span>✳</span> ABIDJAN <span>✳</span> BOULANGERIE ARTISANALE <span>✳</span> BON CAFÉ <span>✳</span> BONNE COMPAGNIE <span>✳</span> ABIDJAN <span>✳</span></div></div>
      <section className="section-wrap featured-section"><div className="section-heading"><div><span className="eyebrow">Menu du jour</span><h2>Le petit-déj<br /><em>du King.</em></h2></div><a className="text-link" href="/carte.html#petit-dejeuner-king">Toute la carte <span>↗</span></a></div><div className="featured-grid">{featured.map((item, index) => <article className={`featured-card featured-card-${index + 1}`} key={item.id}><div className="featured-photo"><img src={`/img/${item.image}`} alt={item.alt} loading="lazy" /><span className="card-index">0{index + 1}</span></div><div className="featured-card-copy"><h3>{item.name}</h3><span>{formatPrice(item.price)}</span></div><AddToCartButton product={item} /></article>)}</div></section>
      <section className="home-story"><div className="story-image"><img src="/img/salle-comptoir.jpg" alt="La salle Bakery’s, son comptoir et sa vitrine à viennoiseries" loading="lazy" /><span className="image-note">Le goût des choses simples</span></div><div className="story-copy"><span className="eyebrow">Depuis 2018 · à Abidjan</span><h2>Salé, sucré,<br /><em>toujours King.</em></h2><p>Chez Bakery’s, le petit-déjeuner se prend au sérieux. Viennoiseries, omelettes, crêpes, alloco ou sandwichs grillés, avec un bon café ou un jus d’orange : on vous sert tous les jours, du matin au soir, aux 2 Plateaux Aghien.</p><a className="button button-outline" href="/carte.html">Voir le menu <span>↗</span></a></div></section>
      <section className="reviews-section section-wrap"><div className="reviews-intro"><span className="eyebrow">Vos mots, notre plus belle récompense</span><h2>Le King<br /><em>vu par vous.</em></h2><p>Les petits mots que vous nous laissez nous donnent envie de remettre le four en route chaque matin.</p><div className="rating"><strong>4,3</strong><span><span aria-label="5 étoiles">★★★★★</span><small>sur Google</small></span></div></div><ReviewCarousel /></section>
      <HomeGallery />
      <section className="home-visit"><div className="visit-image"><img src="/img/salle-le-king.jpg" alt="La salle Bakery’s avec ses banquettes et le néon Le King du petit déjeuner" loading="lazy" /></div><div className="visit-copy"><span className="eyebrow">On vous garde une place</span><h2>À très vite<br /><em>au café.</em></h2><p>Retrouvez-nous aux 2 Plateaux Aghien pour un petit-déjeuner ou un café entre amis.</p><a className="button button-cream" href="/voir.html">Nous trouver <span>↗</span></a></div></section>
    </SiteLayout>
  );
}
