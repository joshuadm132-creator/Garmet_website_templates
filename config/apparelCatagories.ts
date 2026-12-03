export type ApparelCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
};

export const apparelCategories: ApparelCategory[] = [
  {
    id: "sportswear",
    name: "Sportswear",
    description: "Clothing designed for movement and activity.",
    image: "/images/categories/sportswear.jpg",
    slug: "sportswear",
  },
  {
    id: "workwear",
    name: "Workwear",
    description: "Practical clothing for professional environments.",
    image: "/images/categories/workwear.jpg",
    slug: "workwear",
  },
  {
    id: "formalwear",
    name: "Formal Wear",
    description: "Blazers, skirts and elegant formal clothing.",
    image: "/images/categories/formalwear.jpg",
    slug: "formal-wear",
  },
  {
    id: "safety",
    name: "Safety Gear",
    description: "Protective clothing for workplace requirements.",
    image: "/images/categories/safety.jpg",
    slug: "safety-gear",
  },
  {
    id: "casualwear",
    name: "Casual Wear",
    description: "Everyday clothing for different occasions.",
    image: "/images/categories/casualwear.jpg",
    slug: "casual-wear",
  },
];