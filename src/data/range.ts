/*
  Our range. Each category is one tab on /our-range, and each item is one card.

  To add a product photo: put the file in public/images/range/ and set the
  item's image to its path, e.g. image: '/images/range/continental-cake.jpg'.
  Items without an image show the logo placeholder.
*/

export interface RangeItem {
  name: string;
  description?: string;
  containsNuts?: boolean;
  image?: string;
  /** false keeps a large cake off the online order form. */
  orderable?: boolean;
}

export interface RangeCategory {
  id: string;
  title: string;
  intro?: string;
  photo?: { src: string; alt: string; width: number; height: number };
  items: RangeItem[];
}

export const range: RangeCategory[] = [
  {
    id: 'large',
    title: 'Large cakes',
    items: [
      { name: 'Continental Cake', description: 'Traditional Italian sponge cake, filled with vanilla and chocolate custard and soaked in liqueur.', image: '/images/range/continental-cake.jpg' },
      { name: 'Tiramisu Cake', description: 'Layers of vanilla sponge and mascarpone cream, soaked in coffee.', image: '/images/range/tiramisu-cake.jpg' },
      { name: 'Black Forest Cake', description: 'Layers of chocolate sponge, cherry jam and fresh cream, soaked in cherry juice.', image: '/images/range/black-forest-cake.jpg' },
      { name: 'Vanilla Saint Honoré Cake', description: 'Puff pastry shell filled with vanilla custard, topped with vanilla profiteroles.', image: '/images/range/vanilla-saint-honore-cake.jpg' },
      { name: 'Baked Ricotta Cake', description: 'Baked shortbread pastry filled with sweet ricotta.', image: '/images/range/baked-ricotta-cake.jpg' },
      { name: 'Baked Nutella Ricotta Cake', description: 'Baked shortbread filled with sweet ricotta and Nutella.', containsNuts: true, image: '/images/range/baked-nutella-ricotta-cake.jpg' },
      { name: 'Cookies and Cream Cheesecake', description: 'Creamy cheesecake with Oreos, on an Oreo biscuit base.', image: '/images/range/cookies-and-cream-cheesecake.jpg' },
      { name: 'Chocolate Mud Cake', description: 'Rich but fluffy chocolate mud cake.', image: '/images/range/chocolate-mud-cake.jpg' },
      { name: 'Caramel Mud Cake', description: 'Vanilla mud cake swirled with caramel.', image: '/images/range/caramel-mud-cake.jpg' },
      { name: 'Marble Mud Cake', description: 'Vanilla mud cake swirled with strawberry and chocolate.', image: '/images/range/marble-mud-cake.jpg' },
      { name: 'Fruit Flan', description: 'Shortbread shell filled with vanilla custard, topped with fresh fruit.', image: '/images/range/fruit-flan-cake.jpg' },
      { name: 'Lemon Meringue Cake', description: 'Shortbread shell filled with lemon curd, topped with meringue.', image: '/images/range/lemon-meringue-cake.jpg' },
      { name: 'Custard Log Cake', description: 'Sugared donut filled with vanilla custard.', image: '/images/range/custard-log-cake.jpg' },
      { name: 'Biscoff Guglhof Cake', description: 'Tea cake mixed and coated with Biscoff spread.', image: '/images/range/biscoff-guglhof-cake.jpg' },
      { name: 'Plain Guglhof Cake', description: 'Vanilla and chocolate swirl tea cake, dusted in icing sugar.', image: '/images/range/plain-guglhof-cake.jpg' },
      { name: 'Apple Pie', description: 'Shortbread pastry filled with apple chunks.', image: '/images/range/apple-pie-cake.jpg' },
      { name: 'Crostata', image: '/images/range/crostata.jpg', orderable: false },
      { name: 'Pistachio Cheesecake', containsNuts: true, image: '/images/range/pistachio-cheesecake.jpg', orderable: false },
      { name: 'Biscoff Cheesecake', image: '/images/range/biscoff-cheesecake-cake.jpg', orderable: false },
      { name: 'Biscoff Cream Cake', image: '/images/range/biscoff-cream-cake.jpg', orderable: false },
      { name: 'Chocolate Ganache Cake', image: '/images/range/chocolate-ganache-cake.jpg', orderable: false },
      { name: 'Chocolate Drip Cake', image: '/images/range/chocolate-drip-cake.jpg', orderable: false },
      { name: 'Profiterole Cake', containsNuts: true, image: '/images/range/profiterole-cake.jpg', orderable: false },
      { name: 'Ferrero Profiterole Cake', containsNuts: true, image: '/images/range/ferrero-profiterole-cake.jpg', orderable: false },
      { name: 'Biscoff Saint Honoré Cake', image: '/images/range/biscoff-saint-honore-cake.jpg', orderable: false },
      { name: 'Biscoff Custard Log Cake', image: '/images/range/biscoff-custard-log-cake.jpg', orderable: false },
      { name: 'Kinder Custard Log Cake', image: '/images/range/kinder-custard-log-cake.jpg', orderable: false },
      { name: 'Blueberry Ricotta Tart', image: '/images/range/blueberry-ricotta-tart.jpg', orderable: false },
      { name: 'Caramel Tart', image: '/images/range/caramel-tart.jpg', orderable: false },
      { name: 'Fruit Trifle', image: '/images/range/fruit-trifle.jpg', orderable: false },
    ],
  },
  {
    id: 'small',
    title: 'Small cakes',
    photo: { src: '/images/range/small-cakes.jpg', alt: 'A selection of small cakes and pastries, including a vanilla slice, eclair, fruit flan and custard log', width: 1800, height: 899 },
    items: [
      { name: 'Vanilla Slice', description: 'Layers of flaky puff pastry and vanilla custard.', image: '/images/range/vanilla-slice.jpg' },
      { name: 'Sfogliatelle', description: 'Flaky pastry filled with sweet ricotta and orange citrus.', image: '/images/range/sfogliatelle.jpg' },
      { name: 'Baked Ricotta Cakes', description: 'Baked shortbread pastry filled with sweet ricotta. Other flavours are mixed into the ricotta.', image: '/images/range/baked-ricotta-cakes.jpg' },
      { name: 'Tiramisu Dome', description: 'Layered sponge soaked in coffee, with mascarpone cream and a dusting of cocoa.', image: '/images/range/tiramisu-dome.jpg' },
      { name: 'Custard Tart', description: 'Shortbread pastry filled with custard.', image: '/images/range/custard-tart.jpg' },
      { name: 'Custard Log', description: 'Sugared donut filled with vanilla custard.', image: '/images/range/custard-log.jpg' },
      { name: 'Fruit Flan', description: 'Shortbread shell filled with vanilla custard, topped with fresh fruit.', image: '/images/range/fruit-flan.jpg' },
      { name: 'Lemon Meringue Cake', description: 'Shortbread tart filled with lemon curd, topped with meringue.', image: '/images/range/lemon-meringue-tart.jpg' },
      { name: 'Biscoff Cheesecake', description: 'Creamy Biscoff cheesecake on a thin layer of crushed Biscoff biscuit.', image: '/images/range/biscoff-cheesecake.jpg' },
      { name: 'Mars Bar Ricotta Cake', description: 'Shortbread tart filled with sweet ricotta, topped with Nutella and caramel.', containsNuts: true, image: '/images/range/mars-bar-ricotta-cake.jpg' },
      { name: 'Peaches Cake', description: 'Brioche bun soaked in liqueur and filled with vanilla custard.', image: '/images/range/peaches-cake.jpg' },
      { name: 'Pavlova Cups', description: 'Layered meringue, fruit and fresh cream.', image: '/images/range/pavlova-cup.jpg' },
      { name: 'Lamington', description: 'Vanilla sponge dipped in chocolate and coated in coconut.', image: '/images/range/lamington.jpg' },
      { name: 'Apple Pie', description: 'Shortbread pastry filled with apple chunks.', image: '/images/range/apple-pie.jpg' },
      { name: 'Apple Turnover', description: 'Folded puff pastry filled with apple chunks.', image: '/images/range/apple-turnover.jpg' },
      { name: 'Biscoff Tart', image: '/images/range/biscoff-tart.jpg' },
      { name: 'Pistachio Tart', containsNuts: true, image: '/images/range/pistachio-tart.jpg' },
      { name: 'Pistachio Cheesecake Slice', containsNuts: true, image: '/images/range/pistachio-cheesecake-slice.jpg' },
      { name: 'Eclair', image: '/images/range/eclair.jpg' },
      { name: 'Cupcakes', image: '/images/range/cupcakes.jpg' },
      { name: 'Mixed Pastry Box', image: '/images/range/mixed-pastry-box.jpg' },
    ],
  },
  {
    id: 'cannoli',
    title: 'Cannoli',
    intro: 'Fried sweet shells, filled with the filling of your choice.',
    photo: { src: '/images/cannoli.jpg', alt: 'A box of cannoli with different fillings, dusted with icing sugar', width: 900, height: 1019 },
    items: [
      { name: 'Ricotta Cannoli', image: '/images/range/cannoli-ricotta.jpg' },
      { name: 'Vanilla Cannoli', image: '/images/range/cannoli-vanilla.jpg' },
      { name: 'Chocolate Cannoli', image: '/images/range/cannoli-chocolate.jpg' },
      { name: 'Pistachio Cannoli', containsNuts: true, image: '/images/range/cannoli-pistachio.jpg' },
      { name: 'Hazelnut Cannoli', containsNuts: true, image: '/images/range/cannoli-hazelnut.jpg' },
      { name: 'Biscoff Cannoli', image: '/images/range/cannoli-biscoff.jpg' },
      { name: 'Bueno Cannoli', image: '/images/range/cannoli-bueno.jpg' },
      { name: 'Cookies and Cream Cannoli', image: '/images/range/cannoli-cookies-and-cream.jpg' },
      { name: 'Coffee Cannoli', image: '/images/range/cannoli-coffee.jpg' },
      { name: 'Limoncello Cannoli', image: '/images/range/cannoli-limoncello.jpg' },
    ],
  },
  {
    id: 'pies',
    title: 'Pies and savoury',
    items: [
      { name: 'Plain Beef Pie', description: 'Tender beef in a flaky pastry crust.', image: '/images/range/plain-beef-pie.jpg' },
      { name: 'Potato and Beef Pie', description: 'A hearty filling of beef and potato in a flaky pastry crust.', image: '/images/range/potato-and-beef-pie.jpg' },
      { name: 'Beef, Cheese and Bacon Pie', description: 'Tender beef, melted cheese and crispy bacon in a flaky pastry crust.', image: '/images/range/beef-cheese-bacon-pie.jpg' },
      { name: 'Curry Beef Pie', description: 'Tender beef in a rich curry filling, wrapped in a flaky pastry crust.', image: '/images/range/curry-beef-pie.jpg' },
      { name: 'Pepper Beef Pie', description: 'Tender beef in a rich pepper filling, wrapped in a flaky pastry crust.', image: '/images/range/pepper-beef-pie.jpg' },
      { name: 'Mushroom Beef Pie', description: 'Tender beef and mushrooms in a rich filling.', image: '/images/range/mushroom-beef-pie.jpg' },
      { name: 'Chicken Pie', description: 'Tender chicken in a rich pastry crust.', image: '/images/range/chicken-pie.jpg' },
      { name: 'Sausage Roll', description: 'Flaky pastry filled with savoury sausage.', image: '/images/range/sausage-roll.jpg' },
      { name: 'Spinach and Ricotta Pastie', description: 'Flaky pastry filled with spinach and creamy ricotta.', image: '/images/range/spinach-ricotta-pastie.jpg' },
    ],
  },
];
