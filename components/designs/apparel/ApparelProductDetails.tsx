"use client";

import Link from "next/link";
import { useState } from "react";
import type { ApparelProduct } from "@/config/apparelProducts";

type Props = {
  product: ApparelProduct;
};

export default function ApparelProductDetail({ product }: Props) {
  const [selectedColour, setSelectedColour] = useState(
    product.availableColours[0]
  );

  const [quantities, setQuantities] = useState<Record<string, number>>(
    Object.fromEntries(product.availableSizes.map((size) => [size, 0]))
  );

  const totalQuantity = Object.values(quantities).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const meetsMinimum = totalQuantity >= product.minimumOrder;

  function updateQuantity(size: string, value: number) {
    setQuantities((current) => ({
      ...current,
      [size]: Math.max(0, Math.floor(value)),
    }));
  }

  function submitEnquiry() {
    const orderDetails = product.availableSizes
      .filter((size) => quantities[size] > 0)
      .map((size) => `${size}: ${quantities[size]}`)
      .join(", ");

    const message = [
      `Bulk order enquiry for ${product.name}`,
      `Colour: ${selectedColour}`,
      `Quantities: ${orderDetails}`,
      `Total units: ${totalQuantity}`,
    ].join("\n");

    sessionStorage.setItem("apparelOrderEnquiry", message);

    window.location.href = "/preview/apparel#contact";
  }

  return (
    <main className="min-h-screen bg-[#F3F2EC] text-[#202925]">
      {/* Header */}
      <header className="border-b border-[#DDE1DC] bg-[#202925] px-6 py-6 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/preview/apparel"
            className="text-xl font-semibold tracking-tight"
          >
            THREADWORKS
          </Link>

          <Link
            href="/preview/apparel#product-catalogue"
            className="text-sm text-white/75 hover:text-white"
          >
            Back to catalogue
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Product image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-[#E8EBE6]">
            <div
              role="img"
              aria-label={product.imageAlt}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url("${product.image}")`,
              }}
            />
          </div>

          {/* Product information */}
          <div>
            <p className="mb-5 text-sm text-[#64766B]">
              {product.category}
            </p>

            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#626A64]">
              {product.description}
            </p>

            <div className="mt-10 border-y border-[#DDE1DC] py-6">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-[#626A64]">Minimum order quantity</span>
                <strong>{product.minimumOrder} units</strong>
              </div>

              <div className="mt-4 flex justify-between gap-4 text-sm">
                <span className="text-[#626A64]">Product reference</span>
                <strong>{product.id}</strong>
              </div>
            </div>

            {/* Colour selection */}
            <div className="mt-10">
              <h2 className="font-semibold">Select colour</h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.availableColours.map((colour) => (
                  <button
                    key={colour}
                    type="button"
                    onClick={() => setSelectedColour(colour)}
                    aria-pressed={selectedColour === colour}
                    className={`border px-4 py-3 text-sm transition-colors ${
                      selectedColour === colour
                        ? "border-[#202925] bg-[#202925] text-white"
                        : "border-[#C9D0C9] hover:border-[#202925]"
                    }`}
                  >
                    {colour}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity by size */}
            <div className="mt-10">
              <div className="mb-5 flex items-end justify-between gap-4">
                <h2 className="font-semibold">Order quantities</h2>
                <span className="text-sm text-[#626A64]">
                  Units per size
                </span>
              </div>

              <div className="border-t border-[#DDE1DC]">
                {product.availableSizes.map((size) => (
                  <div
                    key={size}
                    className="flex items-center justify-between border-b border-[#DDE1DC] py-4"
                  >
                    <span className="font-medium">{size}</span>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={quantities[size]}
                      onChange={(event) =>
                        updateQuantity(size, Number(event.target.value))
                      }
                      aria-label={`Quantity for size ${size}`}
                      className="w-24 border border-[#C9D0C9] bg-white px-3 py-2 text-center outline-none focus:border-[#202925]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Order summary */}
            <div className="mt-8 bg-[#E5E9E3] p-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#626A64]">
                  Total quantity
                </span>

                <span className="text-2xl font-semibold">
                  {totalQuantity} units
                </span>
              </div>

              <p className="mt-3 text-sm text-[#626A64]">
                Minimum order: {product.minimumOrder} units
              </p>

              <p
                className={`mt-2 text-sm ${
                  meetsMinimum ? "text-[#315D42]" : "text-[#8A6540]"
                }`}
              >
                {meetsMinimum
                  ? "Minimum order requirement met."
                  : `${product.minimumOrder - totalQuantity} more units needed to meet the minimum.`}
              </p>
            </div>

            <button
              type="button"
              onClick={submitEnquiry}
              disabled={!meetsMinimum}
              className="mt-7 w-full bg-[#202925] px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-[#405449] disabled:cursor-not-allowed disabled:bg-[#A9B0AA]"
            >
              Request Bulk Order
            </button>

            <p className="mt-4 text-xs leading-6 text-[#747C75]">
              Submitting a request does not confirm an order. Final pricing,
              availability and delivery arrangements must be agreed with the
              supplier.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}