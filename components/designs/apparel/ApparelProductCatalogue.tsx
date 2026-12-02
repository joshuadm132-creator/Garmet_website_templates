import { apparelProducts } from "@/config/apparelProducts";
import ApparelProductCard from "./ApparelProductCard";

export default function ApparelProductCatalogue() {
  const featuredProducts = apparelProducts.filter(
    (product) => product.featured
  );

  return (
    <section
      id="product-catalogue"
      className="bg-[#F3F2EC] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm text-[#64766B]">
              Product catalogue
            </p>

            <h2 className="text-4xl font-semibold tracking-tight text-[#202925] md:text-5xl">
              Products for every requirement.
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#626A64]">
            Browse our product range and enquire about quantities,
            available options and bulk supply.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ApparelProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}