export const menuSections = [
  {
    id: 'petit-dejeuner-king', title: 'Le petit-déj du King',
    intro: 'Salé, sucré, toujours King. Servi tous les jours, du matin au soir, aux 2 Plateaux Aghien.',
    items: [
      ['Menu Vallon', 'Un petit-déjeuner généreux, servi avec les incontournables de Bakery’s.', '8500'],
      ['Alloco œuf', 'Alloco et œuf, le duo qui met Abidjan à table.', '2000'],
      ['Menu 225 · bouillie de mil', 'Bouillie de mil pour commencer la journée tout en douceur.', '3000'],
      ['Double Croq Madame', 'Deux croques gratinés, généreux et gourmands.', '5000'],
      ['Crêpe Nutella', 'Une crêpe moelleuse garnie de Nutella.', '3000'],
    ],
  },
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
  { id: 'menu-vallon', name: 'Menu Vallon', price: 8500, image: 'petit-dej-plateau.jpg', alt: 'Petit-déjeuner Bakery’s servi sur plateau avec omelette, pain, cake et café' },
  { id: 'alloco-oeuf', name: 'Alloco œuf', price: 2000, image: 'petit-dej-alloco.jpg', alt: 'Alloco et œuf servis chez Bakery’s' },
  { id: 'menu-225', name: 'Menu 225 · bouillie de mil', price: 3000, image: 'harouna-box.jpg', alt: 'Menu 225 Bakery’s avec bouillie de mil' },
  { id: 'double-croq-madame', name: 'Double Croq Madame', price: 5000, image: 'croque-frites.jpg', alt: 'Croque Madame et frites Bakery’s' },
  { id: 'crepe-nutella', name: 'Crêpe Nutella', price: 3000, image: 'crepes-riz.jpg', alt: 'Crêpes préparées chez Bakery’s' },
];

const productPhotos = ['MENU1.png', 'MENU5.png', 'MENU16.png', 'MENU22.png', 'MENU28.png', 'MENU35.png', 'MENU44.png', 'MENU50.png'];
const photosBySection = {
  'petit-dejeuner-king': ['petit-dej-plateau.jpg', 'petit-dej-alloco.jpg', 'harouna-box.jpg', 'croque-frites.jpg', 'crepes-riz.jpg'],
};
const stableProductIds = {
  'petit-dejeuner-king-0': 'menu-vallon',
  'petit-dejeuner-king-1': 'alloco-oeuf',
  'petit-dejeuner-king-2': 'menu-225',
  'petit-dejeuner-king-3': 'double-croq-madame',
  'petit-dejeuner-king-4': 'crepe-nutella',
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
  image: photosBySection[section.id]?.[index] || productPhotos[(index + menuSections.indexOf(section)) % productPhotos.length],
})));
