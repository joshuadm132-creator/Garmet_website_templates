import Link from "next/link";
import { homepageContent } from "@/config/homepage";

export default function ApparelIntroduction() {
  const content = homepageContent.apparel.introduction;

  return (
    <section
      id="about"
      className="bg-[#F3F2EC] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          {/* Introduction */}
          <div className="max-w-xl">
            <p className="mb-6 text-sm text-[#64766B]">
              Clothing and supply
            </p>

            <h2 className="font-sans text-4xl font-semibold leading-tight tracking-tight text-[#202925] md:text-5xl lg:text-6xl">
              {content.title}
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#626A64] md:text-lg">
              {content.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="#products"
                className="bg-[#202925] px-7 py-4 text-sm text-white transition-colors hover:bg-[#405449]"
              >
                View our products
              </Link>

              <Link
                href="#contact"
                className="text-sm text-[#202925] underline underline-offset-4 transition-colors hover:text-[#64766B]"
              >
                Discuss a requirement
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative min-h-[420px] overflow-hidden bg-[#D9DED7] md:min-h-[580px]">
            <div
              role="img"
              aria-label={content.imageAlt}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${content.image}")`,
              }}
            />

            <div className="absolute bottom-0 left-0 bg-[#202925] px-7 py-6 text-white md:px-10 md:py-8">
              <p className="text-lg font-semibold">
                Apparel solutions
              </p>
              <p className="mt-2 text-sm text-white/65">
                For businesses and individuals
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}