
import SiteNavigation from "@/components/shared/SiteNavigation";
import { designs } from "@/config/site";
import BoutiqueIntroduction from "./boutique/BrandIntroduction";
import BoutiqueCollections from "./boutique/CollectionSection";
import FeaturedProducts from "./boutique/FeaturedProducts";
import ContactSection from "@/components/shared/contact";
export default function BoutiqueHome() {
  const config = designs.boutique;

  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#24231F]">
      <SiteNavigation config={config} variant="boutique" />

      <section
        id="home"
        className="relative flex min-h-[680px] items-center overflow-hidden bg-[#DDD5C9] lg:min-h-[760px]"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-black/25" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-2xl text-white">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em]">
              A considered approach to style
            </p>

            <h1 className="font-serif text-6xl leading-[0.98] tracking-tight md:text-8xl">
              Clothing that
              <br />
              speaks for you.
            </h1>

            <p className="mt-7 max-w-md text-base leading-7 text-white/85 md:text-lg">
              Discover thoughtfully selected pieces, timeless silhouettes
              and everyday essentials designed to make an impression.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#collections"
                className="bg-white px-8 py-4 text-xs font-semibold uppercase tracking-wider text-[#24231F] transition hover:bg-[#E8DED0]"
              >
                Discover the collection
              </a>

              <a
                href="#about"
                className="border border-white/70 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#24231F]"
              >
                Our story
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 right-10 hidden text-xs uppercase tracking-[0.2em] text-white/80 md:block">
          Style / Quality / Expression
        </div>
      </section>


       <BoutiqueIntroduction />
       <BoutiqueCollections/>
       <FeaturedProducts />
       <ContactSection design="boutique" />
    </main>
  );
}
