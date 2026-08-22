/**
 * Homepage content, transcribed from Figma node 699:2983.
 *
 * Copy, prices and imagery are the designer's placeholders. Swap this module
 * for a CMS or catalogue feed later; the section components read from here only.
 */

export type Collection = {
  slug: string;
  title: string;
  /** Figma splits some descriptions across two colours — see `descriptionAccent`. */
  description: string;
  /** Trailing fragment rendered in gold. Empty when the design uses one colour. */
  descriptionAccent?: string;
  image: string;
  href: string;
};

export const collections: Collection[] = [
  {
    slug: "the-classics",
    title: "The Classics",
    description: "Timeless whites, ",
    descriptionAccent: "forever elegant.",
    image: "/images/collections/the-classics.png",
    href: "/collections/the-classics",
  },
  {
    slug: "the-pastels",
    title: "The Pastels",
    description: "Soft hues, subtle ",
    descriptionAccent: "sophistication.",
    image: "/images/collections/the-pastels.png",
    href: "/collections/the-pastels",
  },
  {
    slug: "the-festive-edit",
    title: "The Festive Edit",
    description: "Celebrate in handcrafted luxury.",
    image: "/images/collections/the-festive-edit.png",
    href: "/collections/the-festive-edit",
  },
];

export type Category = {
  label: string;
  image: string;
  href: string;
  /**
   * Figma nudges some circle crops horizontally/vertically. Expressed as a
   * CSS object-position so the framing matches the design.
   */
  objectPosition?: string;
};

export const categories: Category[] = [
  { label: "Women", image: "/images/categories/women.png", href: "/women" },
  { label: "Men", image: "/images/categories/men.png", href: "/men" },
  {
    label: "Dupattas",
    image: "/images/categories/dupattas.png",
    href: "/dupattas",
  },
  {
    label: "Kurta Sets",
    image: "/images/categories/kurta-sets.png",
    href: "/kurta-sets",
  },
  {
    label: "Menswear",
    image: "/images/categories/menswear.png",
    href: "/menswear",
  },
  {
    label: "Accessories",
    image: "/images/categories/accessories.png",
    href: "/accessories",
  },
];

export type CraftImage = {
  /** Figma layer name, used as the alt text. */
  alt: string;
  /**
   * null until the photograph is exported from Figma (699:3206–3209).
   * Drop the file into public/images/craft/ and set the path here.
   */
  image: string | null;
};

/** Figma 699:3205 — four equal 320x200 tiles, full-bleed, in this order. */
export const craftImages: CraftImage[] = [
  { alt: "Artisan embroidering", image: null },
  { alt: "Chikankari fabric detail", image: null },
  { alt: "Hands stitching", image: null },
  { alt: "Thread spools", image: null },
];

export type Product = {
  name: string;
  price: string;
  badge?: string;
  image: string;
  href: string;
};

export const newArrivals: Product[] = [
  {
    name: "Ivory Chikankari Kurta Set",
    price: "₹12,500",
    badge: "New",
    image: "/images/products/ivory-chikankari-kurta-set.png",
    href: "/products/ivory-chikankari-kurta-set",
  },
  {
    name: "Pastel Pink Chikankari Kurta Set",
    price: "₹11,800",
    badge: "New",
    image: "/images/products/pastel-pink-chikankari-kurta-set.png",
    href: "/products/pastel-pink-chikankari-kurta-set",
  },
  {
    name: "Sage Green Chikankari Kurta Set",
    price: "₹12,900",
    badge: "New",
    image: "/images/products/sage-green-chikankari-kurta-set.png",
    href: "/products/sage-green-chikankari-kurta-set",
  },
  {
    name: "Sky Blue Chikankari Kurta Set",
    price: "₹12,500",
    badge: "New",
    image: "/images/products/sky-blue-chikankari-kurta-set.png",
    href: "/products/sky-blue-chikankari-kurta-set",
  },
  {
    name: "White Chikankari Short Kurta",
    price: "₹8,900",
    badge: "New",
    image: "/images/products/white-chikankari-short-kurta.png",
    href: "/products/white-chikankari-short-kurta",
  },
];
