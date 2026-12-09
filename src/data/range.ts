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
  /** Not kept in store. Shows the phone or in store note under the name and keeps the cake off the online order form. */
  madeToOrder?: boolean;
  /** Large cakes only: how many people it serves, shown on the order form. Defaults to '10'. */
  serves?: string;
}

export interface RangeCategory {
  id: string;
  title: string;
  intro?: string;
  photo?: { src: string; alt: string; width: number; height: number; position?: string };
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
      { name: 'Golden Gaytime Saint Honoré Cake', description: 'Puff pastry shell filled with Golden Gaytime custard, topped with Golden Gaytime profiteroles.', madeToOrder: true, image: '/images/range/golden-gaytime-saint-honore-cake.jpg' },
      { name: 'Rocher Saint Honoré Cake', description: 'Puff pastry shell filled with Ferrero Rocher custard, topped with Ferrero Rocher profiteroles.', containsNuts: true, madeToOrder: true, image: '/images/range/rocher-saint-honore-cake.jpg' },
      { name: 'Biscoff Saint Honoré Cake', description: 'Puff pastry shell filled with Biscoff custard, topped with Biscoff profiteroles.', madeToOrder: true, image: '/images/range/biscoff-saint-honore-cake.jpg' },
      { name: 'Baked Ricotta Cake', description: 'Baked shortbread pastry filled with sweet ricotta.', image: '/images/range/baked-ricotta-cake.jpg' },
      { name: 'Baked Nutella Ricotta Cake', description: 'Baked shortbread pastry filled with sweet ricotta and Nutella.', containsNuts: true, image: '/images/range/baked-nutella-ricotta-cake.jpg' },
      { name: 'Blueberry Ricotta Tart', description: 'Baked shortbread pastry filled with sweet ricotta, topped with blueberry.', image: '/images/range/blueberry-ricotta-tart.jpg' },
      { name: 'Caramel Ricotta Tart', description: 'Baked shortbread pastry filled with sweet ricotta, topped with caramel.', image: '/images/range/caramel-ricotta-tart.jpg' },
      { name: 'Mars Bar Ricotta Tart', description: 'Baked shortbread pastry filled with sweet ricotta, topped with caramel and Nutella.', containsNuts: true, image: '/images/range/mars-bar-ricotta-tart.jpg' },
      { name: 'Cookies and Cream Cheesecake', description: 'Creamy cheesecake with Oreos, on an Oreo biscuit base.', image: '/images/range/cookies-and-cream-cheesecake.jpg' },
      { name: 'Pistachio Cheesecake', description: 'Creamy pistachio cheesecake on a biscuit base.', containsNuts: true, image: '/images/range/pistachio-cheesecake.jpg' },
      { name: 'Biscoff Cheesecake', description: 'Creamy cheesecake with Biscoff, on a Biscoff biscuit base.', image: '/images/range/biscoff-cheesecake-cake.jpg' },
      { name: 'Chocolate Mud Cake', description: 'Rich but fluffy chocolate mud cake.', image: '/images/range/chocolate-mud-cake.jpg' },
      { name: 'Caramel Mud Cake', description: 'Vanilla mud cake swirled with caramel.', image: '/images/range/caramel-mud-cake.jpg' },
      { name: 'Red Velvet Mud Cake', description: 'Rich red velvet mud cake. Available in 6 and 10 person sizes.', image: '/images/range/red-velvet-mud-cake.jpg' },
      { name: 'Fruit Flan', description: 'Shortbread shell filled with vanilla custard, topped with fresh fruit.', image: '/images/range/fruit-flan-cake.jpg' },
      { name: 'Lemon Meringue Cake', description: 'Shortbread shell filled with lemon curd, topped with meringue.', image: '/images/range/lemon-meringue-cake.jpg' },
      { name: 'Pavlova', description: 'Layered meringue, fruit and fresh cream. Available in berry or passionfruit, in 6 and 10 person sizes.', image: '/images/range/pavlova.jpg' },
      { name: 'Custard Log Cake', serves: '6-8', description: 'Sugared donut filled with vanilla custard.', image: '/images/range/custard-log-cake.jpg' },
      { name: 'Custard Biscoff Log Cake', serves: '6-8', description: 'Sugared donut filled with vanilla custard, topped with Biscoff spread and biscuits.', image: '/images/range/biscoff-custard-log-cake.jpg' },
      { name: 'Kinder Custard Log Cake', serves: '6-8', description: 'Sugared donut filled with custard, topped with wafer pieces and Kinder chocolate.', containsNuts: true, image: '/images/range/kinder-custard-log-cake.jpg' },
      { name: 'Biscoff Guglhof Cake', serves: '6-8', description: 'Tea cake mixed and coated with Biscoff spread.', image: '/images/range/biscoff-guglhof-cake.jpg' },
      { name: 'Plain Guglhof Cake', serves: '6-8', description: 'Vanilla and chocolate swirl tea cake, dusted in icing sugar.', image: '/images/range/plain-guglhof-cake.jpg' },
      { name: 'Apple Pie', serves: '6-8', description: 'Shortbread pastry filled with apple chunks.', image: '/images/range/apple-pie-cake.jpg' },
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
      { name: 'Baked Ricotta Biscoff Cake', description: 'Baked shortbread pastry filled with sweet ricotta, topped with Biscoff and a Biscoff biscuit.', image: '/images/range/baked-ricotta-biscoff-cake.jpg' },
      { name: 'Baked Ricotta Pistachio Cake', description: 'Baked shortbread pastry filled with sweet ricotta, topped with pistachio cream and crushed pistachios.', containsNuts: true, image: '/images/range/baked-ricotta-pistachio-cake.jpg' },
      { name: 'Tiramisu Dome', description: 'Layered sponge soaked in coffee, with mascarpone cream and a dusting of cocoa.', image: '/images/range/tiramisu-dome.jpg' },
      { name: 'Custard Tart', description: 'Shortbread pastry filled with custard. More varieties available in store.', image: '/images/range/custard-tart.jpg' },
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
      { name: 'Chocolate Eclair', description: 'Choux pastry filled with fresh cream, topped with chocolate.', image: '/images/range/chocolate-eclair.jpg' },
    ],
  },
  {
    id: 'cannoli',
    title: 'Cannoli',
    intro: 'Fried sweet shells, filled with the filling of your choice.',
    photo: { src: '/images/cannoli-piping-wide.jpg', alt: 'Piping pistachio cream into a freshly fried cannoli shell', width: 1800, height: 1200, position: 'center 60%' },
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
