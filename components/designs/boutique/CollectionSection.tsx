import Link from "next/link";
import { homepageContent } from "@/config/homepage";

export default function BoutiqueCollections() {
  const content = homepageContent.boutique.offerings;

  return (
    <section
      id="collections"
      className="bg-[#F8F6F1] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm text-[#8A705C]">
              Explore our selection
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#24231F] md:text-5xl">
              {content.title}
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#716B63]">
            {content.description}
          </p>
        </div>

        {/* Collection cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {content.items.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E4DC]">
                <div
                  role="img"
                  aria-label={item.imageAlt}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url("${item.image}")`,
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                  <span className="mb-3 block text-sm text-white/70">
                    0{index + 1}
                  </span>

                  <h3 className="font-serif text-2xl md:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/80">
                    {item.description}
                  </p>

                  <span className="mt-6 inline-block border-b border-white/70 pb-1 text-sm">
                    Explore
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}