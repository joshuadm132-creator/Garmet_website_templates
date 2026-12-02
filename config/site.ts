
export type DesignId = "boutique" | "studio" | "apparel";

export type NavigationLink = {
  label: string;
  href: string;
};

export type DesignConfig = {
  id: DesignId;
  name: string;
  description: string;
  brand: string;
  navigation: NavigationLink[];
  primaryAction: {
    label: string;
    href: string;
  };
};

export const designs: Record<DesignId, DesignConfig> = {
  boutique: {
    id: "boutique",
    name: "Fashion Boutique",
    description: "An editorial storefront for modern clothing brands.",
    brand: "MAISON",
    navigation: [
      { label: "Home", href: "#home" },
      { label: "Collections", href: "#collections" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    primaryAction: {
      label: "Explore Collection",
      href: "#collections",
    },
  },

  studio: {
    id: "studio",
    name: "Garment Studio",
    description: "A creative presentation for tailoring and custom clothing.",
    brand: "FORME STUDIO",
    navigation: [
      { label: "Home", href: "#home" },
      { label: "Our Craft", href: "#craft" },
      { label: "Services", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contact", href: "#contact" },
    ],
    primaryAction: {
      label: "Start a Project",
      href: "#contact",
    },
  },

  apparel: {
    id: "apparel",
    name: "Apparel Works",
    description: "A professional website for clothing production and supply.",
    brand: "THREADWORKS",
    navigation: [
      { label: "Home", href: "#home" },
      { label: "Products", href: "#products" },
      { label: "Capabilities", href: "#capabilities" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    primaryAction: {
      label: "Request a Quote",
      href: "#contact",
    },
  },
};
