import { homepageContent } from "@/config/homepage";

export default function BoutiqueIntroduction() {
  const content = homepageContent.boutique.introduction;

  return (
    <section
      id="about"
      className="bg-[#F8F6F1] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2 md:gap-20">
        {/* Image */}
        <div className="relative min-h-[420px] overflow-hidden md:min-h-[600px]">
          <div
            role="img"
            aria-label={content.imageAlt}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url("${content.image}")` }}
          />
        </div>

        {/* Introduction */}
        <div className="max-w-xl">
          <p className="mb-6 text-sm text-[#8A705C]">
            The philosophy
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#24231F] md:text-5xl lg:text-6xl">
            {content.title}
          </h2>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#716B63] md:text-lg">
            {content.description}
          </p>

          <a
            href="#collections"
            className="mt-10 inline-block border-b border-[#24231F] pb-2 text-sm text-[#24231F] transition-colors hover:border-[#A65D42] hover:text-[#A65D42]"
          >
            Discover our collection
          </a>
        </div>
      </div>
    </section>
  );
}