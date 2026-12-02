import type { DesignId } from "./site";

export type HomepageContent = {
  introduction: IntroductionContent;
  offerings: OfferingSection;
  capabilities?: CapabilitySection;
  portfolio?: PortfolioSection;
  contact: ContactSection;
};

type IntroductionContent = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type Offering = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

type OfferingSection = {
  title: string;
  description: string;
  items: Offering[];
};

type Capability = {
  number: string;
  title: string;
  description: string;
};

type CapabilitySection = {
  title: string;
  description: string;
  items: Capability[];
};
type PortfolioSection = {
  title: string;
  description: string;
  items: {
    title: string;
    category: string;
    image: string;
    imageAlt: string;
  }[];
};

type ContactSection = {
  eyebrow: string;
  title: string;
  description: string;
  nameLabel: string;
  emailLabel: string;
  messageLabel: string;
  buttonLabel: string;
};

export const homepageContent: Record<DesignId, HomepageContent> = {
  boutique: {
    introduction: {
      title: "A considered approach to everyday style.",
      description:
        "Discover clothing chosen for its character, comfort and versatility. Pieces that work together and make getting dressed feel effortless.",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200",
      imageAlt: "Fashion collection displayed in a clothing store",
    },
    offerings: {
      title: "Find your style.",
      description:
        "Explore a selection of clothing for different moments, moods and occasions.",
      items: [
        {
          title: "Everyday Wear",
          description: "Comfortable pieces designed for everyday life.",
          image:
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
          imageAlt: "Contemporary everyday fashion",
          href: "#collections",
        },
        {
          title: "New Arrivals",
          description: "Discover the latest additions to the collection.",
          image:
            "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
          imageAlt: "Curated clothing collection",
          href: "#collections",
        },
        {
          title: "Occasion Wear",
          description: "Pieces for moments worth dressing up for.",
          image:
            "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
          imageAlt: "Elegant occasion clothing",
          href: "#collections",
        },
      ],
    },
    contact: {
  eyebrow: "Get in touch",
  title: "We'd love to hear from you.",
  description:
    "Have a question about a collection, a product or an order? Send us a message.",
  nameLabel: "Your name",
  emailLabel: "Email address",
  messageLabel: "How can we help?",
  buttonLabel: "Send an enquiry",
},
  },

  studio: {
    introduction: {
      title: "Clothing shaped around the individual.",
      description:
        "From the first idea to the finished garment, thoughtful design and careful construction bring each piece to life.",
      image:
        "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=1200",
      imageAlt: "Tailoring and garment-making workspace",
    },
    offerings: {
      title: "What we create.",
      description:
        "Explore the different ways a garment can be designed, developed and made.",
      items: [
        {
          title: "Custom Garments",
          description: "Clothing developed around individual requirements.",
          image:
            "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800",
          imageAlt: "Carefully tailored clothing",
          href: "#services",
        },
        {
          title: "Alterations",
          description: "Adjustments that help garments achieve a better fit.",
          image:
            "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800",
          imageAlt: "Garment tailoring detail",
          href: "#services",
        },
        {
          title: "Design Projects",
          description: "Developing clothing ideas from concept to completion.",
          image:
            "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800",
          imageAlt: "Fashion design workspace",
          href: "#portfolio",
        },
      ],
    },
    portfolio: {
  title: "A closer look at our work.",
  description:
    "Explore the details, materials and creative ideas behind garment design and construction.",
  items: [
    {
      title: "The Art of Tailoring",
      category: "Craftsmanship",
      image:
        "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000",
      imageAlt: "Tailored clothing and garment details",
    },
    {
      title: "Everyday Form",
      category: "Contemporary Clothing",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000",
      imageAlt: "Contemporary clothing styling",
    },
    {
      title: "The Finishing Touch",
      category: "Garment Details",
      image:
        "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=1000",
      imageAlt: "Garment finishing and tailoring",
    },
  ],
  
},
 contact: {
  eyebrow: "Start a conversation",
  title: "Let's create something together.",
  description:
    "Tell us about your garment idea, tailoring requirements or upcoming project.",
  nameLabel: "Your name",
  emailLabel: "Email address",
  messageLabel: "Tell us about your project",
  buttonLabel: "Discuss your project",
},
  },

  apparel: {
    introduction: {
      title: "A practical partner for clothing supply.",
      description:
        "Explore apparel solutions for businesses, organisations and independent buyers. This concept can be adapted to reflect a supplier, wholesaler or garment manufacturer.",
      image:
        "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1200",
      imageAlt: "Organised apparel collection",
    },
    offerings: {
      title: "Explore our range.",
      description:
        "A flexible product catalogue for presenting clothing categories and supply options.",
      items: [
        {
          title: "Workwear",
          description: "Clothing options for professional and workplace use.",
          image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
          imageAlt: "Plain apparel and workwear",
          href: "#products",
        },
        {
          title: "Casual Apparel",
          description: "Everyday clothing across a range of styles.",
          image:
            "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
          imageAlt: "Casual clothing collection",
          href: "#products",
        },
        {
          title: "Bulk Orders",
          description: "A starting point for business and quantity enquiries.",
          image:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800",
          imageAlt: "Folded garments prepared for supply",
          href: "#contact",
        },
      ],
    },
      capabilities: {
    title: "Built around your requirements.",
    description: "We provide flexible apparel solutions for different customer needs.",
    items: [
      {
        number: "01",
        title: "Business Supply",
        description: "Clothing supply options for retailers and organisations.",
      },
      {
        number: "02",
        title: "Bulk Orders",
        description: "Options for customers sourcing clothing in larger quantities.",
      },
      {
        number: "03",
        title: "Custom Requirements",
        description: "Customisation options based on customer requirements.",
      },
    ],
  },// Inside apparel
contact: {
  eyebrow: "Business enquiries",
  title: "Let's discuss your requirements.",
  description:
    "Contact us about product supply, bulk orders or a specific apparel requirement.",
  nameLabel: "Contact person",
  emailLabel: "Business email",
  messageLabel: "Describe your requirements",
  buttonLabel: "Submit enquiry",
},
  },

};