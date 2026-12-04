
import SiteNavigation from "@/components/shared/SiteNavigation";
import { designs } from "@/config/site";
import ApparelIntroduction from "./apparel/BusinessIntroduction";
import ProductCategories from "./apparel/ProductCategories";
import CapabilitiesSection from "./apparel/CapabilitiesSection"; 
import ApparelProductCatalogue from "./apparel/ApparelProductCatalogue";
import ContactSection from "@/components/shared/contact";
import CategoryCarousel from "@/components/designs/apparel/CategoryCarousel";
import { apparelCategories } from "@/config/apparelCatagories";
export default function ApparelHome() {
  const config = designs.apparel;

  return (
    <main className="min-h-screen bg-[#F1F2EE] text-[#202925]">
      <SiteNavigation config={config} variant="apparel" />

      <section
        id="home"
        className="relative min-h-[680px] overflow-hidden bg-[#202925] lg:min-h-[760px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-[#17201C]/75" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center px-6 py-24 lg:min-h-[760px] lg:px-10">
          <div className="max-w-3xl text-white">
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#B6C6AE]">
              Apparel / Production / Supply
            </p>

            <h1 className="text-6xl font-bold uppercase leading-[0.95] tracking-tight md:text-8xl">
              Made to move
              <br />
              business forward.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Clothing solutions for businesses, organisations and
              individuals. From everyday apparel to specialised garments
              and bulk supply.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="bg-[#B6C6AE] px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#202925] transition hover:bg-white"
              >
                Explore products
              </a>

              <a
                href="#contact"
                className="border border-white/50 px-8 py-4 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#202925]"
              >
                Discuss a project
              </a>
            </div>

            <div className="mt-20 grid max-w-xl grid-cols-2 gap-8 border-t border-white/20 pt-6">
              <div>
                <p className="text-sm font-semibold text-[#B6C6AE]">
                  Business orders
                </p>
                <p className="mt-2 text-xs text-white/65">
                  Solutions for organisations and teams.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#B6C6AE]">
                  Individual orders
                </p>
                <p className="mt-2 text-xs text-white/65">
                  Garments for personal requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ApparelIntroduction/>
      <section className="py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
    <div className="mb-8 max-w-2xl">
      <h2 className="text-3xl font-medium text-[#202925] md:text-4xl">
        Clothing for every purpose.
      </h2>

      <p className="mt-3 text-[#6B726C]">
        Explore our range of garments, from professional workwear
        to formal clothing and everyday essentials.
      </p>
    </div>

    <CategoryCarousel
      categories={apparelCategories}
       variant="auto"
      direction="left"
    />
  </div>
</section>
      <ProductCategories/>
     <ApparelProductCatalogue />
      <CapabilitiesSection/>
      <ContactSection design="apparel" />
    </main>
  );
}
