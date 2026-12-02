import Link from "next/link";
import { homepageContent } from "@/config/homepage";

export default function ProductCategories() {
  const content = homepageContent.apparel.offerings;

  return (
    <section
      id="products"
      className="bg-white px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm text-[#64766B]">
              Our product range
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-[#202925] md:text-5xl">
              {content.title}
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#626A64]">
            {content.description}
          </p>
        </div>

        {/* Categories */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, index) => (
            <article key={item.title} className="group">
              <Link href={item.href} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E8EBE6]">
                  <div
                    role="img"
                    aria-label={item.imageAlt}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("${item.image}")`,
                    }}
                  />
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-[#DDE1DC] py-6">
                  <div>
                    <h3 className="text-xl font-semibold text-[#202925]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-6 text-[#626A64]">
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="mt-1 text-xl text-[#64766B] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}