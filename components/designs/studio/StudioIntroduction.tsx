import Link from "next/link";
import { homepageContent } from "@/config/homepage";

export default function StudioIntroduction() {
  const content = homepageContent.studio.introduction;

  return (
    <section
      id="craft"
      className="bg-[#EDE7DC] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          {/* Main image */}
          <div className="relative min-h-[420px] bg-[#D6CBB9] md:min-h-[620px]">
            <div
              role="img"
              aria-label={content.imageAlt}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${content.image}")`,
              }}
            />

            <div className="absolute bottom-0 left-0 bg-[#B7A48A] px-6 py-5 text-[#38342E] md:px-9">
              <p className="font-serif text-xl">
                Made with intention.
              </p>
            </div>
          </div>

          {/* Text content */}
          <div className="py-4 lg:py-12">
            <p className="mb-6 text-sm text-[#89745D]">
              Inside the studio
            </p>

            <h2 className="max-w-xl font-serif text-4xl leading-tight text-[#38342E] md:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#71695E] md:text-lg">
              {content.description}
            </p>

            <div className="mt-12 border-t border-[#C9BDAA] pt-8">
              <Link
                href="#services"
                className="inline-flex items-center gap-4 text-sm text-[#38342E] transition-colors hover:text-[#9A6749]"
              >
                Explore our services
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}