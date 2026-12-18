const toSlug = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const megaMenuCategories = [
  {
    title: "Living Room",
    href: "/living-room",
    items: [
      "Sofas & Couches",
      "Coffee Tables",
      "Side Tables",
      "TV Units",
      "Lounge Chairs",
      "Console Tables",
    ],
  },
  {
    title: "Decor",
    href: "/decor",
    items: [
      "Decorative Vases",
      "Wall Art",
      "Decorative Mirrors",
      "Sculptures",
      "Candles & Holders",
      "Decorative Trays",
    ],
  },
  {
    title: "Bedroom",
    href: "/bedroom",
    items: [
      "Beds",
      "Bedside Tables",
      "Wardrobes",
      "Dressing Tables",
      "Chest of Drawers",
      "Bedside Lamps",
    ],
  },
  {
    title: "Furnishings",
    href: "/furnishings",
    items: [
      "Bedsheets",
      "Cushion Covers",
      "Comforters",
      "Curtains",
      "Throws",
      "Rugs & Carpets",
    ],
  },
  {
    title: "Dining Room",
    href: "/dining-room",
    items: [
      "Dining Tables",
      "Dining Chairs",
      "Dining Table Sets",
      "Sideboards",
      "Bar Stools",
      "Serving Trolleys",
    ],
  },
  {
    title: "Tableware",
    href: "/tableware",
    items: [
      "Dinner Sets",
      "Plates",
      "Bowls",
      "Serving Platters",
      "Cups & Mugs",
      "Glassware",
    ],
  },
  {
    title: "Kitchen",
    href: "/kitchen",
    items: [
      "Cookware Sets",
      "Pots & Pans",
      "Kitchen Storage Containers",
      "Spice Racks",
      "Chopping Boards",
      "Kitchen Organizers",
    ],
  },
  {
    title: "Bath & Laundry",
    href: "/bath-laundry",
    items: [
      "Bath Towels",
      "Bath Mats",
      "Shower Curtains",
      "Soap Dispensers",
      "Bathroom Organizers",
      "Laundry Baskets",
    ],
  },
].map((cat) => ({
  ...cat,
  links: cat.items.map((label) => ({
    label,
    href: `${cat.href}/${toSlug(label)}`,
  })),
}));
