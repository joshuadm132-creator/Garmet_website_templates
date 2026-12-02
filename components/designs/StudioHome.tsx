
import SiteNavigation from "@/components/shared/SiteNavigation";
import { designs } from "@/config/site";
import StudioIntroduction from "./studio/StudioIntroduction";
import ServicesSection from "./studio/ServicesSection";
import PortfolioSection from "./studio/PortfolioSection";

import ContactSection from "@/components/shared/contact";
export default function StudioHome() {
  const config = designs.studio;

  return (
    <main className="min-h-screen bg-[#EDE7DC] text-[#38342E]">
      <SiteNavigation config={config} variant="studio" />

      <section
        id="home"
        className="mx-auto grid min-h-[700px] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24"
      >
        <div className="max-w-xl">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#A16C4D]">
            The art of making
          </p>

          <h1 className="font-serif text-6xl leading-[1.05] tracking-tight md:text-7xl">
            Made with care.
            <br />
            Made for you.
          </h1>

          <p className="mt-8 max-w-md text-base leading-8 text-[#71695E]">
            From the first idea to the final stitch, we create garments
            shaped around your style, your needs and your individuality.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#services"
              className="bg-[#A16C4D] px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#80543B]"
            >
              Explore our services
            </a>

            <a
              href="#portfolio"
              className="text-sm font-medium underline underline-offset-8 transition hover:text-[#A16C4D]"
            >
              View our work
            </a>
          </div>

          <div className="mt-16 border-t border-[#CFC5B7] pt-6">
            <p className="font-serif text-2xl italic text-[#776B5E]">
              Thoughtfully made, beautifully finished.
            </p>
          </div>
        </div>

        <div className="relative min-h-[480px] lg:min-h-[600px]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1500&q=85')",
            }}
          />

          <div className="absolute -bottom-5 -left-5 hidden bg-[#D9C8B5] p-6 md:block">
            <p className="text-xs uppercase tracking-[0.2em] text-[#6D5849]">
              The studio
            </p>
            <p className="mt-2 font-serif text-xl">
              A place for ideas to take shape.
            </p>
          </div>
        </div>
      </section>
        <StudioIntroduction />
        <ServicesSection/>
        <PortfolioSection />
        <ContactSection design="studio" />
    </main>
  );
}
