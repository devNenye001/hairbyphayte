export const products = [
  { id: 'clara-baby', name: 'Clara Baby', price: 49000, oldPrice: 55000, image: '/wig3.jpeg' },
  { id: 'cooperate-girly', name: 'Cooperate Girly', price: 65000, image: '/wig2.jpeg' },
  { id: 'dollface-hair', name: 'Dollface Hair', price: 55000, image: '/wig4.jpeg' },
  { id: 'glossy-girl', name: 'Glossy Girl', price: 65000, image: '/wig5.jpeg' },
];

export const featuredWig = products[2];

export const formatNaira = (value) => `₦${value.toLocaleString('en-NG')}`;

export const menuItems = [
  { label: 'New Arrivals', to: '/#new-arrivals' },
  { label: 'Best Sellers', to: '/#best-sellers' },
  { label: 'Wishlist', to: '/wishlist' },
  {
    label: 'Shop',
    to: '/shop',
    submenu: {
      links: [
        { label: 'Clara Wig', to: '/shop/clara-wig' },
        { label: 'Cooperate Girly', to: '/shop/cooperate-girly' },
        { label: 'Dollface Hair', to: '/shop/dollface-hair' },
        { label: 'Glossy Hair', to: '/shop/glossy-hair' },
      ],
      allLink: { label: 'Shop all Wigs', to: '/shop' },
    },
  },
  { label: 'Cart', to: '/cart' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
