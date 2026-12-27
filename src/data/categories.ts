import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "blazers",
    name: "Blazers & Tailoring",
    shortName: "Blazers",
    description:
      "Sharp, structured blazers tailored for Lagos boardrooms, weddings and effortless evenings out.",
    image: "/images/blazer-1.jpg",
    group: "Fashion",
  },
  {
    slug: "shirts",
    name: "Shirts & Tops",
    shortName: "Shirts & Tops",
    description:
      "Crisp poplin, breathable linen and elevated everyday tees designed to stay fresh in the Nigerian climate.",
    image: "/images/shirt-1.jpg",
    group: "Fashion",
  },
  {
    slug: "trousers",
    name: "Trousers & Bottoms",
    shortName: "Trousers",
    description:
      "High-waisted palazzos, tailored wide-legs and perfectly fitted denim for every occasion.",
    image: "/images/trouser-1.jpg",
    group: "Fashion",
  },
  {
    slug: "gym-wear",
    name: "Gym Wear & Activewear",
    shortName: "Gym Wear",
    description:
      "Sweat-wicking, squat-proof activewear that moves with you from the gym to brunch in Victoria Island.",
    image: "/images/lookbook-2.jpg",
    group: "Fashion",
  },
  {
    slug: "two-piece",
    name: "Two-Piece & Sets",
    shortName: "Two-Piece Sets",
    description:
      "Matching co-ords and statement two-piece sets — the easiest way to look put together in seconds.",
    image: "/images/dress-2.jpg",
    group: "Fashion",
  },
  {
    slug: "dresses",
    name: "Dresses & Gowns",
    shortName: "Dresses",
    description:
      "From crisp midi silhouettes to occasion-ready gowns, crafted for weddings, owambe and everything between.",
    image: "/images/dress-1.jpg",
    group: "Fashion",
  },
  {
    slug: "thrift",
    name: "Thrift & Curated Pre-Loved",
    shortName: "Thrift Edits",
    description:
      "Hand-picked, quality-checked vintage and pre-loved gems. One-of-a-kind finds, freshly steamed and ready to wear.",
    image: "/images/lookbook-1.jpg",
    group: "Fashion",
  },
  {
    slug: "skincare",
    name: "Skincare & Beauty",
    shortName: "Skincare",
    description:
      "Gentle, results-driven serums, moisturisers and body care curated for Nigerian skin and humid weather.",
    image: "/images/skincare-1.jpg",
    group: "Beauty",
  },
  {
    slug: "hair-fragrance",
    name: "Hair & Fragrance",
    shortName: "Hair & Scents",
    description:
      "Luxury hair care, wigs and signature scents that linger long after you leave the room.",
    image: "/images/perfume-1.jpg",
    group: "Beauty",
  },
  {
    slug: "bags-luggage",
    name: "Bags & Luggage",
    shortName: "Bags & Luggage",
    description:
      "Structured handbags, everyday totes, backpacks and travel-ready luggage built to last.",
    image: "/images/bag-2.jpg",
    group: "Accessories",
  },
  {
    slug: "jewellery",
    name: "Jewellery & Accessories",
    shortName: "Jewellery",
    description:
      "Tarnish-resistant gold-layered necklaces, earrings and finishing touches for the perfect glow.",
    image: "/images/jewel-1.jpg",
    group: "Accessories",
  },
  {
    slug: "shoes-leather",
    name: "Shoes & Leather Goods",
    shortName: "Shoes & Leather",
    description:
      "Handcrafted leather sandals, statement heels and clean sneakers made for Nigerian streets.",
    image: "/images/shoes-1.jpg",
    group: "Accessories",
  },
  {
    slug: "home-essentials",
    name: "Home & Essentials",
    shortName: "Home & Living",
    description:
      "Thoughtful home accents and everyday lifestyle pieces that make your space feel like yours.",
    image: "/images/home-2.jpg",
    group: "Lifestyle",
  },
];

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
