import Link from "next/link";
import type { ApparelProduct } from "@/config/apparelProducts";

type Props = {
  product: ApparelProduct;
};

export default function ApparelProductCard({ product }: Props) {
  return (
    <article className="group border border-[#DDE1DC] bg-white">
      {/* Product image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EBE6]">
        <div
          role="img"
          aria-label={product.imageAlt}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url("${product.image}")`,
          }}
        />

        <span className="absolute left-4 top-4 bg-[#202925] px-3 py-2 text-xs text-white">
          {product.category}
        </span>
      </div>

      {/* Product details */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
        <Link
            href={`/preview/apparel/products/${product.slug}`}
            className="text-xl font-semibold text-[#202925] hover:text-[#64766B]"
            >
            {product.name}
        </Link>

          <span className="shrink-0 text-xs text-[#64766B]">
            {product.id}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#626A64]">
          {product.description}
        </p>

        {/* Order information */}
        <div className="mt-6 border-t border-[#DDE1DC] pt-5">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-[#626A64]">Minimum order</span>
            <span className="font-semibold text-[#202925]">
              {product.minimumOrder} units
            </span>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-sm text-[#626A64]">Available sizes</p>

            <div className="flex flex-wrap gap-2">
              {product.availableSizes.map((size) => (
                <span
                  key={size}
                  className="border border-[#DDE1DC] px-2 py-1 text-xs text-[#202925]"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-sm text-[#626A64]">Available colours</p>

            <div className="flex flex-wrap gap-2">
              {product.availableColours.map((colour) => (
                <span
                  key={colour}
                  className="bg-[#F0F2EE] px-2 py-1 text-xs text-[#405449]"
                >
                  {colour}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bulk order action */}
        <Link
          href={`/preview/apparel/products/${product.slug}`}
          className="mt-7 flex w-full items-center justify-center bg-[#202925] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#405449]"
        >
          Buy in Bulk
          <span className="ml-3" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}