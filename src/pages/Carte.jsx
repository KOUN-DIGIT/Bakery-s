import SiteLayout, { AddToCartButton } from '../components/SiteLayout.jsx';
import { formatPrice } from '../components/CartContext.jsx';
import { menuSections, products } from '../data/menu.js';

const menuPhotos = ['petit-dej-plateau.jpg', 'petit-dej-alloco.jpg', 'petit-dej-omelette.jpg', 'harouna-box.jpg', 'croque-frites.jpg', 'crepes-riz.jpg', 'frappe-oreo.jpg', 'baguette-cake-jus.jpg'];

export default function Carte() {
  return (
    <SiteLayout>
      <section className="menu-hero"><div className="section-wrap menu-hero-inner"><div><span className="eyebrow"><span className="eyebrow-dot" />Fait maison, ici à Abidjan</span><h1>Menu du<br /><em>jour.</em></h1><p>Tout est fait maison dans notre cuisine, avec des ingrédients locaux dès que possible. On espère que cela vous plaira.</p></div><div className="menu-hero-image"><img src="/img/menu2.png" alt="Un petit-déjeuner servi chez Bakery’s" fetchPriority="high" /><span>À table !</span></div></div></section>
      <nav className="menu-jump section-wrap" aria-label="Sections du menu">{menuSections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}<span>↘</span></a>)}</nav>
      <div className="menu-sections section-wrap">{menuSections.map((section, sectionIndex) => <details id={section.id} className="menu-section" key={section.id} open><summary className="menu-section-head"><span className="menu-number">0{sectionIndex + 1}</span><span className="menu-section-title"><h2>{section.title}</h2><span className="menu-collapse-mark" aria-hidden="true" /></span><span className="menu-section-intro">{section.intro}</span></summary><div className="menu-list">{section.items.map(([name, description], index) => { const product = products.find((item) => item.sectionId === section.id && item.index === index); return <article className="menu-item" key={name}><div><h3>{name}</h3>{description && <p>{description}</p>}</div><div className="menu-price"><strong>{formatPrice(product.price)}</strong><AddToCartButton product={product} /></div></article>; })}</div></details>)}</div>
      <section className="food-gallery"><div className="section-wrap"><div className="section-heading"><div><span className="eyebrow">À chaque heure sa gourmandise</span><h2>Ça se partage<br /><em>avec plaisir.</em></h2></div><p>Un petit aperçu de ce qui vous attend au fournil.</p></div><div className="food-gallery-grid">{menuPhotos.map((photo, index) => <figure key={photo}><img src={`/img/${photo}`} alt={`Petit-déjeuner et gourmandise Bakery’s, photo ${index + 1}`} loading="lazy" /></figure>)}</div></div></section>
      <p className="menu-note">La carte évolue au fil des saisons et des fournées. Certains produits peuvent être épuisés en cours de journée.</p>
    </SiteLayout>
  );
}
