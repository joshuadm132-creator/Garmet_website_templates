export type ApparelProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  availableSizes: string[];
  availableColours: string[];
  minimumOrder: number;
  featured: boolean;
};

export const apparelProducts: ApparelProduct[] = [
  {
    id: "apparel-001",
    slug: "classic-cotton-tshirt",
    name: "Classic Cotton T-Shirt",
    category: "Casual Wear",
    description:
      "A versatile everyday T-shirt suitable for retail, uniforms and customised apparel.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
    imageAlt: "Plain cotton T-shirt",
    availableSizes: ["S", "M", "L", "XL", "XXL"],
    availableColours: ["White", "Black", "Navy", "Grey"],
    minimumOrder: 20,
    featured: true,
  },
  {
    id: "apparel-002",
    slug: "business-polo-shirt",
    name: "Business Polo Shirt",
    category: "Corporate Wear",
    description:
      "A smart casual clothing option for teams, organisations and businesses.",
    image:
      "https://images.unsplash.com/photo-1625910513413-5fc9a1d7c2a1?w=900",
    imageAlt: "Polo shirt apparel",
    availableSizes: ["S", "M", "L", "XL", "XXL"],
    availableColours: ["Black", "White", "Navy"],
    minimumOrder: 20,
    featured: true,
  },
  {
    id: "apparel-003",
    slug: "workwear-trousers",
    name: "Workwear Trousers",
    category: "Workwear",
    description:
      "Practical trouser options for workplace and professional clothing requirements.",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900",
    imageAlt: "Casual workwear trousers",
    availableSizes: ["S", "M", "L", "XL"],
    availableColours: ["Black", "Navy", "Khaki"],
    minimumOrder: 15,
    featured: true,
  },
  {
    id: "apparel-004",
    slug: "hooded-sweatshirt",
    name: "Hooded Sweatshirt",
    category: "Casual Wear",
    description:
      "A comfortable sweatshirt option for clothing retailers and group orders.",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900",
    imageAlt: "Hooded sweatshirt",
    availableSizes: ["S", "M", "L", "XL", "XXL"],
    availableColours: ["Black", "Grey", "Navy"],
    minimumOrder: 20,
    featured: true,
  },
];