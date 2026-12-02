
export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  price: number;
  currency: "USD";
  image: string;
  imageAlt: string;
  availableSizes: string[];
  availableColours: string[];
  featured: boolean;
};

export const products: Product[] = [
  {
    id: "maison-001",
    slug: "classic-linen-shirt",
    name: "Classic Linen Shirt",
    category: "Shirts",
    description:
      "A relaxed everyday shirt with a clean silhouette and breathable linen-inspired finish. Designed to work just as well on its own as it does layered.",
    price: 38,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000",
    imageAlt: "Neutral coloured classic button-up shirt",
    availableSizes: ["XS", "S", "M", "L", "XL"],
    availableColours: ["Ivory", "Sand", "White"],
    featured: true,
  },
  {
    id: "maison-002",
    slug: "tailored-wide-leg-trousers",
    name: "Tailored Wide-Leg Trousers",
    category: "Trousers",
    description:
      "A versatile tailored trouser with a relaxed wide-leg cut. A considered wardrobe staple for both casual and more formal styling.",
    price: 56,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1000",
    imageAlt: "Tailored neutral trousers",
    availableSizes: ["XS", "S", "M", "L", "XL"],
    availableColours: ["Black", "Stone", "Charcoal"],
    featured: true,
  },
  {
    id: "maison-003",
    slug: "structured-overshirt",
    name: "Structured Overshirt",
    category: "Outerwear",
    description:
      "A structured layering piece with a simple, understated design. Made for transitional dressing and everyday versatility.",
    price: 72,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1000",
    imageAlt: "Minimal structured outerwear",
    availableSizes: ["S", "M", "L", "XL"],
    availableColours: ["Olive", "Black", "Taupe"],
    featured: true,
  },
  {
    id: "maison-004",
    slug: "relaxed-weekend-set",
    name: "Relaxed Weekend Set",
    category: "Matching Sets",
    description:
      "An easy matching set with a relaxed fit and understated styling. A comfortable option for weekends and informal occasions.",
    price: 64,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000",
    imageAlt: "Casual coordinated fashion outfit",
    availableSizes: ["XS", "S", "M", "L"],
    availableColours: ["Cream", "Grey", "Black"],
    featured: true,
  },
  {
    id: "maison-005",
    slug: "everyday-cotton-tee",
    name: "Everyday Cotton Tee",
    category: "Essentials",
    description:
      "A clean everyday T-shirt with a simple shape and easy-to-style finish. Designed as a foundation for casual outfits.",
    price: 24,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000",
    imageAlt: "Minimal plain cotton T-shirt",
    availableSizes: ["XS", "S", "M", "L", "XL"],
    availableColours: ["White", "Black", "Grey", "Navy"],
    featured: true,
  },
  {
    id: "maison-006",
    slug: "minimal-knit-sweater",
    name: "Minimal Knit Sweater",
    category: "Knitwear",
    description:
      "A versatile knitwear piece with a timeless silhouette. Easy to layer over a shirt or wear on its own.",
    price: 58,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1000",
    imageAlt: "Neutral knit sweater",
    availableSizes: ["S", "M", "L", "XL"],
    availableColours: ["Oatmeal", "Charcoal", "Cream"],
    featured: false,
  },
  {
    id: "maison-007",
    slug: "everyday-denim-jeans",
    name: "Everyday Denim Jeans",
    category: "Denim",
    description:
      "An easy-to-wear denim staple with a classic everyday shape. Designed to pair with simple wardrobe essentials.",
    price: 62,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1000",
    imageAlt: "Classic blue denim jeans",
    availableSizes: ["28", "30", "32", "34", "36"],
    availableColours: ["Indigo", "Washed Blue", "Black"],
    featured: false,
  },
  {
    id: "maison-008",
    slug: "classic-midi-dress",
    name: "Classic Midi Dress",
    category: "Dresses",
    description:
      "A simple midi-length dress with an understated silhouette. An adaptable piece for daytime styling and evening occasions.",
    price: 68,
    currency: "USD",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1000",
    imageAlt: "Minimal elegant midi dress",
    availableSizes: ["XS", "S", "M", "L"],
    availableColours: ["Black", "Ivory", "Burgundy"],
    featured: false,
  },
];
