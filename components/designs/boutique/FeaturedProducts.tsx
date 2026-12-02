import { products } from "@/config/products";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  const featuredProducts = products.filter(
    (product) => product.featured
  );

  return (
    <section
      id="featured-products"
      className="bg-[#F8F6F1] px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm text-[#8A705C]">
              The collection
            </p>

            <h2 className="font-serif text-4xl text-[#24231F] md:text-5xl lg:text-6xl">
              Selected pieces.
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#716B63]">
            Explore a selection of pieces from our collection, chosen
            for their versatility, character and everyday appeal.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}