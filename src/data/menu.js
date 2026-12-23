export const menuSections = [
  {
    id: 'viennoiseries', title: 'Viennoiseries & feuilletés',
    intro: 'Nos classiques, feuilletés à la main en trois jours, pour une saveur et une texture d’exception.',
    items: [
      ['Croissant pur beurre', 'Préparé au beurre fermenté, léger, croustillant et très gourmand.', '550'],
      ['Pain au chocolat', 'Notre croissant au beurre garni de deux bâtons de chocolat noir Valrhona.', '650'],
      ['Croissant amande', 'Frangipane maison aux amandes, amandes effilées et voile de sucre.', '800'],
      ['Danoise fruitée de saison', 'Les meilleurs fruits du marché sur une légère crème pâtissière à la vanille.', '750'],
      ['Roulé cardamome-cannelle', 'Pâte moelleuse à la cardamome et à la cannelle, glacée à la perfection.', '700'],
    ],
  },
  {
    id: 'gourmandises', title: 'Gourmandises',
    intro: 'Une part de bonheur, idéale au goûter ou pour un dessert à savourer.',
    items: [
      ['Cheesecake basque (part)', 'Surface caramélisée et cœur crémeux. Fromage frais, œufs fermiers locaux, sucre et crème.', '900'],
      ['Cake citron-huile d’olive (part)', 'Moelleux et parfumé, à l’huile d’olive et au zeste de citron frais.', '750'],
      ['Cookie beurre noisette salé', 'Moelleux au centre, croustillant sur les bords, avec une pointe de fleur de sel.', '450'],
    ],
  },
  {
    id: 'pains', title: 'Pains de fournil',
    intro: 'Fermentation lente, plus digeste, aux arômes complexes. Dès 9 h, jusqu’à épuisement.',
    items: [
      ['Pain au levain classique', 'Une mie bien alvéolée et une croûte croustillante. Farine boulangère, farine complète, eau filtrée et sel marin.', '950'],
      ['Pain complet aux graines', 'Tournesol, lin, courge et sésame pour une texture et un goût délicatement grillés.', '1000'],
      ['Pain de mie seigle', 'Moelleux, avec une légère note de seigle. Idéal grillé.', '1000'],
    ],
  },
  {
    id: 'boissons', title: 'Cafés & boissons',
    intro: 'Préparés avec soin pour bien lancer la matinée.',
    items: [
      ['Espresso', '', '350'],
      ['Latte / flat white / cappuccino', '', '450'],
      ['Café filtre batch brew', '', '400'],
      ['Thé infusé minute', 'English Breakfast, Earl Grey, menthe poivrée ou thé vert.', '400'],
    ],
  },
];

export const featured = [
  { id: 'croissant-pur-beurre', name: 'Croissant pur beurre', price: 550, image: 'menu1.jpg', alt: 'Viennoiseries dorées tout juste sorties du four' },
  { id: 'pain-levain', name: 'Pain au levain classique', price: 950, image: 'MENU16.png', alt: 'Pain artisanal Bakery’s' },
  { id: 'cheesecake-basque', name: 'Cheesecake basque', price: 900, image: 'MENU28.png', alt: 'Gourmandise préparée chez Bakery’s' },
  { id: 'the-infuse', name: 'Thé tout juste infusé', price: 400, image: 'MENU5.png', alt: 'Petit-déjeuner servi chez Bakery’s' },
];

const productPhotos = ['MENU1.png', 'MENU5.png', 'MENU16.png', 'MENU22.png', 'MENU28.png', 'MENU35.png', 'MENU44.png', 'MENU50.png'];
const stableProductIds = {
  'viennoiseries-0': 'croissant-pur-beurre',
  'gourmandises-0': 'cheesecake-basque',
  'pains-0': 'pain-levain',
  'boissons-3': 'the-infuse',
};

export const products = menuSections.flatMap((section) => section.items.map(([name, description, price], index) => ({
  sectionId: section.id,
  index,
  id: stableProductIds[`${section.id}-${index}`] || `${section.id}-${index}`,
  name,
  description,
  price: Number(price),
  image: productPhotos[(index + menuSections.indexOf(section)) % productPhotos.length],
})));
