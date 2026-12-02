import type { Product } from "@/config/products";
import Link from "next/link";
type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currency,
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="group">
      {/* Product image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E4DC]">
        <div
          role="img"
          aria-label={product.imageAlt}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url("${product.image}")`,
          }}
        />

        {product.featured && (
          <span className="absolute left-4 top-4 bg-[#F8F6F1] px-3 py-2 text-xs text-[#24231F]">
            Featured
          </span>
        )}
      </div>

      {/* Product information */}
      <div className="pt-5">
        <p className="text-sm text-[#8A705C]">
          {product.category}
        </p>

        <div className="mt-2 flex items-start justify-between gap-4">
          <Link
            href={`/preview/boutique/products/${product.slug}`}
            className="text-xl font-semibold text-[#202925] hover:text-[#64766B]"
            >
            {product.name}
        </Link>

          <span className="shrink-0 text-sm text-[#24231F]">
            {formattedPrice}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#716B63]">
          {product.description}
        </p>

        <div className="mt-5 flex items-center gap-2">
          <span className="text-xs text-[#8A705C]">
            Sizes:
          </span>

          <div className="flex flex-wrap gap-2">
            {product.availableSizes.map((size) => (
              <span
                key={size}
                className="border border-[#D8D2C8] px-2 py-1 text-xs text-[#716B63]"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}