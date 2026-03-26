export const allHomepages = [
  {
    href: "/",
    imgSrc: "/images/demo/home-electric-bike.png",
    alt: "home-electric-bike",
    name: "CSPD Electric Bike",
  },
];

export const demoItems = [
  {
    href: "/",
    src: "/images/demo/home-electric-bike.png",
    alt: "home-electric-bike",
    name: "CSPD Electric Bike",
    labels: [{ className: "demo-new", text: "Nouveau" }],
  },
];

export const categoryMenu = [
  {
    heading: "Vélos Électriques",
    links: [
      { href: "/category", text: "VTT Électriques" },
      { href: "/category", text: "Vélos de Ville" },
      { href: "/category", text: "Vélos Pliables" },
    ],
  },
  {
    heading: "Pièces Détachées",
    links: [
      { href: "/category", text: "Batteries" },
      { href: "/category", text: "Moteurs" },
      { href: "/category", text: "Pneus & Roues" },
    ],
  },
  {
    heading: "Accessoires",
    links: [
      { href: "/category", text: "Casques" },
      { href: "/category", text: "Éclairage" },
      { href: "/category", text: "Cadenas" },
    ],
  },
];

export const pages = [
  {
    href: "/about-us",
    text: "À propos",
    className: "menu-link-text link text_black-2",
  },
  {
    href: "#",
    text: "Mon compte",
    className: "menu-link-text link text_black-2",
    links: [
      { href: "/my-account", text: "Tableau de bord" },
      { href: "/my-account-orders", text: "Mes commandes" },
      { href: "/my-account-address", text: "Mes adresses" },
      { href: "/my-account-edit", text: "Détails du compte" },
      { href: "/my-account-wishlist", text: "Ma liste de souhaits" },
    ],
  },
];

export const navItems = [
  {
    id: "home",
    label: "Accueil",
    href: "/",
  },
  {
    id: "collections",
    label: "Collection",
    href: "/collection",
  },
  {
    id: "categories",
    label: "Catégorie",
    links: [
      {
        label: "Vélos Électriques",
        links: [
          { href: "/category", label: "VTT Électriques" },
          { href: "/category", label: "Vélos de Ville" },
        ],
      },
      {
        label: "Dernière Sortie",
        href: "/product-detail/1",
      },
    ],
  },
  {
    id: "about",
    label: "À propos",
    href: "/about-us",
  },
];
