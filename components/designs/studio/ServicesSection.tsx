import Link from "next/link";
import { homepageContent } from "@/config/homepage";

export default function ServicesSection() {
  const content = homepageContent.studio.offerings;

  return (
    <section
      id="services"
      className="bg-[#F5F0E7] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-5 text-sm text-[#89745D]">
            What we do
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#38342E] md:text-5xl lg:text-6xl">
            {content.title}
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#71695E]">
            {content.description}
          </p>
        </div>

        {/* Services */}
        <div className="border-t border-[#C9BDAA]">
          {content.items.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-6 border-b border-[#C9BDAA] py-10 md:grid-cols-[80px_1fr_1.1fr] md:items-center md:gap-10 lg:py-14"
            >
              {/* Number */}
              <span className="font-serif text-2xl text-[#A18A70]">
                0{index + 1}
              </span>

              {/* Image */}
              <div className="relative aspect-[5/3] overflow-hidden bg-[#DED5C8] md:aspect-[4/3]">
                <div
                  role="img"
                  aria-label={item.imageAlt}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage: `url("${item.image}")`,
                  }}
                />
              </div>

              {/* Description */}
              <div className="py-2">
                <h3 className="font-serif text-3xl text-[#38342E] md:text-4xl">
                  {item.title}
                </h3>

                <p className="mt-5 max-w-md text-base leading-7 text-[#71695E]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-7 inline-block border-b border-[#89745D] pb-2 text-sm text-[#38342E] transition-colors hover:text-[#9A6749]"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}