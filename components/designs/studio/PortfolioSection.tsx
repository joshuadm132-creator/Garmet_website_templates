import { homepageContent } from "@/config/homepage";

export default function PortfolioSection() {
  const content = homepageContent.studio.portfolio;

  if (!content) return null;

  return (
    <section
      id="portfolio"
      className="bg-[#EDE7DC] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm text-[#89745D]">
              Selected work
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#38342E] md:text-5xl lg:text-6xl">
              {content.title}
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#71695E]">
            {content.description}
          </p>
        </div>

        {/* Asymmetric gallery */}
        <div className="grid gap-8 md:grid-cols-12">
          {content.items.map((item, index) => (
            <article
              key={item.title}
              className={
                index === 0
                  ? "md:col-span-7"
                  : index === 1
                    ? "md:col-span-5 md:mt-24"
                    : "md:col-span-7 md:col-start-3"
              }
            >
              <div
                className={`relative overflow-hidden bg-[#D6CBB9] ${
                  index === 1 ? "aspect-[4/5]" : "aspect-[5/4]"
                }`}
              >
                <div
                  role="img"
                  aria-label={item.imageAlt}
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage: `url("${item.image}")`,
                  }}
                />
              </div>

              <div className="flex justify-between gap-4 border-b border-[#C9BDAA] py-5">
                <div>
                  <h3 className="font-serif text-2xl text-[#38342E]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#89745D]">
                    {item.category}
                  </p>
                </div>

                <span className="text-sm text-[#89745D]">
                  0{index + 1}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}