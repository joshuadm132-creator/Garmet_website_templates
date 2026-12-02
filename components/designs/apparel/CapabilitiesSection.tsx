import { homepageContent } from "@/config/homepage";

export default function CapabilitiesSection() {
  const content = homepageContent.apparel.capabilities;

  if (!content) return null;

  return (
  
    <section
      id="capabilities"
      className="bg-[#202925] px-6 py-24 text-white md:px-12 lg:py-32"
    >
        
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          {/* Introduction */}
          <div>
            <p className="mb-6 text-sm text-[#A8B9AC]">
              Working together
            </p>

            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#C0C9C2]">
              {content.description}
            </p>

            <a
              href="#contact"
              className="mt-10 inline-block border border-[#A8B9AC] px-7 py-4 text-sm text-white transition-colors hover:bg-white hover:text-[#202925]"
            >
              Discuss your requirements
            </a>
          </div>

          {/* Capability list */}
          <div className="border-t border-white/20">
            {content.items.map((item) => (
              <article
                key={item.number}
                className="grid gap-5 border-b border-white/20 py-9 sm:grid-cols-[65px_1fr] sm:gap-8"
              >
                <span className="text-sm text-[#A8B9AC]">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-2xl font-semibold md:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[#C0C9C2] md:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}