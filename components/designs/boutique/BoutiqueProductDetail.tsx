
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/config/products";

type Props = {
  product: Product;
};

export default function BoutiqueProductDetail({ product }: Props) {
  const [selectedSize, setSelectedSize] = useState(
    product.availableSizes[0] ?? ""
  );
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="min-h-screen bg-[#F8F7F4] text-[#282722]">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
        <Link
          href="/preview/boutique"
          className="text-sm text-[#77746D] hover:text-black"
        >
          ← Back to collection
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-20">
          {/* Product image */}
          <div className="aspect-[4/5] overflow-hidden bg-[#ECEAE4]">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Product information */}
          <div className="flex flex-col justify-center">
            <p className="text-sm text-[#858078]">
              {product.category}
            </p>

            <h1 className="mt-3 text-4xl font-medium tracking-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-xl">
              ${product.price.toFixed(2)}
            </p>

            <div className="my-8 h-px bg-[#DEDCD5]" />

            <p className="max-w-lg leading-7 text-[#716E67]">
              {product.description}
            </p>

            {/* Size selection */}
            <div className="mt-9">
              <div className="mb-4 flex justify-between">
                <h2 className="text-sm font-medium">Select size</h2>
                <span className="text-sm text-[#858078]">
                  {selectedSize || "Choose a size"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 min-w-12 border px-4 text-sm transition ${
                      selectedSize === size
                        ? "border-[#282722] bg-[#282722] text-white"
                        : "border-[#D8D5CE] hover:border-[#282722]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <label
                htmlFor="quantity"
                className="mb-3 block text-sm font-medium"
              >
                Quantity
              </label>

              <input
                id="quantity"
                type="number"
                min={1}
                value={quantity}
                onChange={(event) =>
                  setQuantity(Math.max(1, Number(event.target.value) || 1))
                }
                className="h-12 w-24 border border-[#D8D5CE] bg-transparent px-4 outline-none focus:border-[#282722]"
              />
            </div>

            {/* Add to basket */}
            <button
              disabled={!selectedSize}
              onClick={() => {
                alert(
                  `${quantity} × ${product.name} (${selectedSize}) added to basket. Basket functionality will be connected next.`
                );
              }}
              className="mt-9 w-full bg-[#282722] px-6 py-4 text-sm text-white transition hover:bg-[#454239] disabled:opacity-40"
            >
              Add to Basket
            </button>

            <p className="mt-4 text-xs leading-5 text-[#858078]">
              This is a demonstration storefront. Basket and checkout
              functionality are not connected yet.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
