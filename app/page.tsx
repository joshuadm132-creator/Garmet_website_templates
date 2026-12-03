
import Link from "next/link";
import { designs } from "@/config/site";

const mainOptions = [
  {
    id: "apparel",
    title: "Factory",
    description:
      "A professional website for clothing manufacturers, bulk production and garment supply.",
    label: "Manufacturing & Production",
    background: "bg-[#28332F]",
    foreground: "text-white",
    action: "Explore factory design",
  },
  {
    id: "studio",
    title: "Designer",
    description:
      "A creative presentation for custom clothing, fashion design and individual garment work.",
    label: "Fashion & Custom Design",
    background: "bg-[#DCD2C2]",
    foreground: "text-[#473B32]",
    action: "Explore designer concept",
  },
] as const;

const developerPreviews = [
  {
    id: "boutique",
    title: "Fashion Boutique",
    description: "An editorial storefront for modern clothing brands.",
  },
  {
    id: "studio",
    title: "Garment Studio",
    description: "A creative home for custom clothing and tailoring.",
  },
  {
    id: "apparel",
    title: "Apparel Works",
    description: "A professional presentation for manufacturing and supply.",
  },
] as const;

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F4F0] px-6 py-12 text-[#252720] lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="flex items-center justify-between border-b border-[#DAD9D2] pb-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em]">
            Clothing Design
          </p>

          <span className="text-xs text-[#77786F]">
            Website presentations
          </span>
        </header>

        {/* Main introduction */}
        <section className="py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#77786F]">
            Explore our concepts
          </p>

          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            Choose the direction for your business.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#77786F]">
            Explore two approaches to presenting your clothing business.
            Whether your focus is manufacturing or creative fashion design,
            choose the experience that best represents your work.
          </p>
        </section>

        {/* Main customer options */}
        <section className="grid gap-6 md:grid-cols-2">
          {mainOptions.map((option, index) => {
            const config = designs[option.id];

            return (
              <Link
                key={option.id}
                href={`/preview/${option.id}`}
                className="group flex flex-col"
              >
                <div
                  className={`flex aspect-[5/4] flex-col justify-between p-8 transition duration-300 group-hover:brightness-105 md:p-10 ${option.background} ${option.foreground}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.15em]">
                     JUST CLICK
                    </span>

                    <span className="text-2xl transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] opacity-70">
                      {option.label}
                    </p>

                    <h2 className="mt-4 font-serif text-5xl md:text-6xl">
                      {option.title}
                    </h2>

                    <p className="mt-3 text-sm opacity-70">
                      {config.brand}
                    </p>
                  </div>
                </div>

                <div className="border border-t-0 border-[#DAD9D2] p-6 md:p-7">
                  <p className="max-w-md text-sm leading-6 text-[#77786F]">
                    {option.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                    {option.action}
                    <span className="transition-transform group-hover:translate-x-2">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Developer previews */}
        <section className="mt-24 border-t border-[#DAD9D2] pt-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#77786F]">
                Additional concepts
              </p>

              <h2 className="mt-2 font-serif text-2xl">
                Developer previews
              </h2>
            </div>

            <span className="text-xs text-[#999990]">
              Internal use
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {developerPreviews.map((preview) => (
              <Link
                key={preview.id}
                href={`/preview/${preview.id}`}
                className="border border-[#DAD9D2] p-5 transition hover:border-[#999990] hover:bg-[#EFEEE9]"
              >
                <h3 className="text-sm font-semibold">
                  {preview.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#77786F]">
                  {preview.description}
                </p>

                <span className="mt-4 inline-flex text-xs font-semibold text-[#55584F]">
                  Open preview →
                </span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-[#DAD9D2] pt-6 text-xs text-[#77786F]">
          Clothing website concepts · Design presentation
        </footer>
      </div>
    </main>
  );
}
