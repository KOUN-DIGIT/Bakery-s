import SiteLayout from '../components/SiteLayout.jsx';
import PhotoGallery from '../components/PhotoGallery.jsx';

const gallery = [
  { src: '/img/salle-le-king.jpg', alt: 'Le néon Le King du petit déjeuner au-dessus des banquettes Bakery’s' },
  { src: '/img/salle-comptoir.jpg', alt: 'Le comptoir et la vitrine à viennoiseries Bakery’s' },
  { src: '/img/salle-rotin.jpg', alt: 'Les fauteuils en rotin dans la salle Bakery’s' },
  { src: '/img/salle-banquettes-roses.jpg', alt: 'Les banquettes roses de Bakery’s' },
  { src: '/img/petit-dej-plateau.jpg', alt: 'Un petit-déjeuner Bakery’s servi sur plateau' },
  { src: '/img/petit-dej-omelette.jpg', alt: 'Une formule omelette avec pain, muffin et jus' },
  { src: '/img/buffet-traiteur.jpg', alt: 'Un buffet traiteur préparé par Bakery’s' },
];

export default function Histoire() {
  return (
    <SiteLayout>
      <section className="page-hero history-hero"><div className="section-wrap"><span className="eyebrow"><span className="eyebrow-dot" />Une histoire de famille</span><h1>L’amour du grain<br /><em>& bonne compagnie.</em></h1><p>De l’envie de faire autrement est née une adresse où le pain, le café et les gens se retrouvent.</p><div className="history-hero-art"><img src="/img/11.png" alt="L’équipe et les moments de vie chez Bakery’s" /><span className="hero-year">Depuis<br /><strong>2018</strong></span></div></div></section>
      <section className="karine-section section-wrap"><div className="karine-copy"><span className="eyebrow">La fondatrice</span><h2>Voici<br /><em>Karine Dalli.</em></h2><p>Karine Dalli a quitté les bureaux pour retrouver les fourneaux de son enfance. En 2018 naissait Bakery’s, le king du petit-déjeuner à Abidjan.</p><p>Une maison de quartier construite autour des recettes qui se transmettent, du bon pain et de la joie de partager la table.</p><a className="text-link" href="/carte.html">Découvrir nos classiques <span>↗</span></a></div><figure className="karine-photo"><img src="/img/12.png" alt="Karine Dalli et l’équipe Bakery’s" loading="lazy" /><figcaption>La passion du bon, tout simplement.</figcaption></figure></section>
      <section className="values-band"><span>Bien fait</span><span className="value-star">✳</span><span>Fait maison</span><span className="value-star">✳</span><span>Fait ensemble</span></section>
      <section className="gallery-section section-wrap"><div className="section-heading"><div><span className="eyebrow">Quelques instants au fournil</span><h2>La vie chez<br /><em>Bakery’s.</em></h2></div><p>Les fournées, les rencontres et les petits matins qui font notre quotidien.</p></div><PhotoGallery photos={gallery} label="Galerie Bakery’s" /></section>
      <section className="history-cta"><span className="eyebrow">À bientôt autour de la table</span><h2>On vous prépare<br />quelque chose de <em>bon.</em></h2><a className="button button-dark" href="/voir.html">Passer nous voir <span>↗</span></a></section>
    </SiteLayout>
  );
}
