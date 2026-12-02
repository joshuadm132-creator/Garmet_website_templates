
import Link from "next/link";
import { designs } from "@/config/site";

const previews = [
  {
    id: "boutique",
    number: "01",
    title: "Fashion Boutique",
    description: "An editorial storefront for modern clothing brands.",
    background: "bg-[#EAE4DA]",
    foreground: "text-[#332F2A]",
  },
  {
    id: "studio",
    number: "02",
    title: "Garment Studio",
    description: "A creative home for custom clothing and tailoring.",
    background: "bg-[#DCD2C2]",
    foreground: "text-[#473B32]",
  },
  {
    id: "apparel",
    number: "03",
    title: "Apparel Works",
    description: "A professional presentation for manufacturing and supply.",
    background: "bg-[#28332F]",
    foreground: "text-white",
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F4F0] px-6 py-16 text-[#252720] lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between border-b border-[#DAD9D2] pb-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em]">
            Design presentations
          </p>
          <span className="text-xs text-[#77786F]">
            Clothing website concepts
          </span>
        </header>

        <section className="py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#77786F]">
            Three creative directions
          </p>

          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Find the right identity for your clothing business.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-[#77786F]">
            Explore three different approaches to presenting a clothing
            brand, tailoring studio or apparel business.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {previews.map((preview) => {
            const config = designs[preview.id];

            return (
              <article
                key={preview.id}
                className="group flex flex-col"
              >
                <div
                  className={`flex aspect-[4/3] flex-col justify-between p-7 ${preview.background} ${preview.foreground}`}
                >
                  <span className="text-xs tracking-[0.2em]">
                    CONCEPT {preview.number}
                  </span>

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] opacity-70">
                      {config.brand}
                    </p>
                    <h2 className="mt-3 font-serif text-4xl">
                      {preview.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col border border-t-0 border-[#DAD9D2] p-6">
                  <p className="text-sm leading-6 text-[#77786F]">
                    {preview.description}
                  </p>

                  <Link
                    href={`/preview/${preview.id}`}
                    className="mt-7 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider transition group-hover:gap-5"
                  >
                    Explore design
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        <footer className="mt-20 border-t border-[#DAD9D2] pt-6 text-xs text-[#77786F]">
          Clothing website design concepts · Presentation preview
        </footer>
      </div>
    </main>
  );
}
