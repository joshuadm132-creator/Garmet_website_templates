
"use client";

import Link from "next/link";
import { useState } from "react";
import type { ApparelProduct } from "@/config/apparelProducts";

type Props = {
  product: ApparelProduct;
};

type ColourOrder = {
  colour: string;
  sizes: Record<string, number>;
};

type BasketItem = {
  id: string;
  productId: string;
  name: string;
  category: string;
  image: string;
  minimumOrder: number;
  colours: ColourOrder[];
  totalQuantity: number;
};

export default function ApparelProductDetail({ product }: Props) {
  const [selectedColours, setSelectedColours] = useState<string[]>(
    product.availableColours[0] ? [product.availableColours[0]] : []
  );

  const [quantities, setQuantities] = useState<
    Record<string, Record<string, number>>
  >(
    Object.fromEntries(
      product.availableColours.map((colour) => [
        colour,
        Object.fromEntries(
          product.availableSizes.map((size) => [size, 0])
        ),
      ])
    )
  );

  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const totalQuantity = selectedColours.reduce((total, colour) => {
    return (
      total +
      Object.values(quantities[colour] ?? {}).reduce(
        (sum, quantity) => sum + quantity,
        0
      )
    );
  }, 0);

  const meetsMinimum = totalQuantity >= product.minimumOrder;

  function toggleColour(colour: string) {
    const isSelected = selectedColours.includes(colour);

    if (isSelected) {
      setSelectedColours((current) =>
        current.filter((item) => item !== colour)
      );
    } else {
      setSelectedColours((current) => [...current, colour]);

      setRecentlyAdded(colour);

      window.setTimeout(() => {
        setRecentlyAdded((current) =>
          current === colour ? null : current
        );
      }, 1200);
    }

    setAdded(false);
  }

  function updateQuantity(
    colour: string,
    size: string,
    value: number
  ) {
    setQuantities((current) => ({
      ...current,
      [colour]: {
        ...current[colour],
        [size]: Math.max(0, Math.floor(value || 0)),
      },
    }));

    setAdded(false);
  }

  function addToBasket() {
    if (!meetsMinimum || selectedColours.length === 0) return;

    const colourOrders: ColourOrder[] = selectedColours
      .map((colour) => ({
        colour,
        sizes: Object.fromEntries(
          Object.entries(quantities[colour] ?? {}).filter(
            ([, quantity]) => quantity > 0
          )
        ),
      }))
      .filter((item) => Object.keys(item.sizes).length > 0);

    const basketItem: BasketItem = {
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      category: product.category,
      image: product.image,
      minimumOrder: product.minimumOrder,
      colours: colourOrders,
      totalQuantity,
    };

    const existingBasket: BasketItem[] = JSON.parse(
      sessionStorage.getItem("apparelBasket") || "[]"
    );

    sessionStorage.setItem(
      "apparelBasket",
      JSON.stringify([...existingBasket, basketItem])
    );

    setAdded(true);
  }

  return (
   <main className="min-h-screen w-full overflow-x-hidden bg-[#F3F2EC] text-[#202925]">
      <header className="border-b border-[#DDE1DC] bg-[#202925] px-6 py-6 text-white md:px-12">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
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

     <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:px-12 lg:py-20"> <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Product image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EBE6] sm:aspect-[5/4] lg:aspect-[4/5]">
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
          <div className="min-w-0">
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
                <span className="text-[#626A64]">
                  Minimum order quantity
                </span>
                <strong>{product.minimumOrder} units</strong>
              </div>

              <div className="mt-4 flex justify-between gap-4 text-sm">
                <span className="text-[#626A64]">
                  Product reference
                </span>
                <strong>{product.id}</strong>
              </div>
            </div>

            {/* Colour selector */}
            <div className="mt-10">
              <h2 className="font-semibold">Available colours</h2>

              <p className="mt-2 text-sm text-[#626A64]">
                Select the colours required for your order.
              </p>

             <div className="mt-4 flex flex-wrap gap-2">
                {product.availableColours.map((colour) => {
                  const isSelected = selectedColours.includes(colour);

                  return (
                    <button
                      key={colour}
                      type="button"
                      onClick={() => toggleColour(colour)}
                      aria-pressed={isSelected}
                      className={`border px-4 py-2.5 text-sm transition-colors ${
                        isSelected
                          ? "border-[#202925] bg-[#202925] text-white"
                          : "border-[#C9D0C9] bg-transparent hover:border-[#202925]"
                      }`}
                    >
                      {isSelected ? "✓ " : "+ "}
                      {colour}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order matrix */}
            
{/* Order matrix */}
<div className="mt-8 min-w-0 sm:mt-10">
  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="font-semibold">Order quantities</h2>
      <p className="mt-2 text-sm text-[#626A64]">
        Configure quantities by colour and size.
      </p>
    </div>

    <span className="text-xs font-medium text-[#64766B]">
      UNITS
    </span>
  </div>

  {selectedColours.length === 0 ? (
    <div className="border border-[#D5DBD4] bg-[#E9ECE6] px-5 py-10 text-center">
      <p className="text-sm font-medium text-[#202925]">
        No colours selected
      </p>
      <p className="mt-2 text-xs text-[#777F78]">
        Select a colour above to add it to your order.
      </p>
    </div>
  ) : (
    <div className="w-full max-w-full overflow-hidden border border-[#C9D0C9] bg-white">

      {/* Table heading */}
      <div className="flex items-center justify-between gap-3 bg-[#202925] px-4 py-4 text-white sm:px-5">
        <div>
          <p className="text-sm font-semibold">
            Size distribution
          </p>
          <p className="mt-1 text-xs text-white/60">
            {selectedColours.length} colour
            {selectedColours.length !== 1 ? "s" : ""} selected
          </p>
        </div>

        <span className="text-xs text-white/60">
          {product.availableSizes.length} sizes
        </span>
      </div>

      {/* Scrollable table */}
      <div className="w-full overflow-x-auto overscroll-x-contain">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#E8ECE6] text-[#536157]">
              <th className="sticky left-0 z-10 min-w-[110px] border-b border-r border-[#D5DBD4] bg-[#E8ECE6] px-4 py-4 text-left text-xs font-semibold uppercase tracking-wide sm:min-w-[135px]">
                Colour
              </th>

              {product.availableSizes.map((size) => (
                <th
                  key={size}
                  className="min-w-[65px] border-b border-r border-[#D5DBD4] px-2 py-4 text-center text-xs font-semibold sm:min-w-[75px]"
                >
                  {size}
                </th>
              ))}

              <th className="min-w-[65px] border-b border-[#D5DBD4] px-3 py-4 text-center text-xs font-semibold">
                Total
              </th>
            </tr>
          </thead>

          <tbody>
            {selectedColours.map((colour, index) => {
              const rowTotal = Object.values(
                quantities[colour] ?? {}
              ).reduce((sum, quantity) => sum + quantity, 0);

              return (
                <tr
                  key={colour}
                  className={`transition-colors duration-1000 ${
                    recentlyAdded === colour
                      ? "bg-[#DDEBDD]"
                      : index % 2 === 0
                        ? "bg-white"
                        : "bg-[#F7F8F5]"
                  }`}
                >
                  <td
                    className={`sticky left-0 z-10 border-b border-r border-[#E1E5DF] px-4 py-4 font-medium text-[#303B33] transition-colors duration-1000 ${
                      recentlyAdded === colour
                        ? "bg-[#DDEBDD]"
                        : index % 2 === 0
                          ? "bg-white"
                          : "bg-[#F7F8F5]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#64766B]" />
                      <span className="whitespace-nowrap">
                        {colour}
                      </span>
                    </div>
                  </td>

                  {product.availableSizes.map((size) => (
                    <td
                      key={size}
                      className="border-b border-r border-[#E1E5DF] px-1.5 py-3 text-center sm:px-2"
                    >
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={quantities[colour]?.[size] ?? 0}
                        onChange={(event) =>
                          updateQuantity(
                            colour,
                            size,
                            Number(event.target.value)
                          )
                        }
                        aria-label={`${colour}, size ${size}`}
                        className="h-9 w-12 border border-[#DCE1DA] bg-[#F8F9F6] text-center text-sm text-[#202925] outline-none transition-colors focus:border-[#64766B] focus:bg-white focus:ring-1 focus:ring-[#64766B] sm:w-14"
                      />
                    </td>
                  ))}

                  <td className="border-b border-[#E1E5DF] px-3 py-3 text-center font-semibold tabular-nums text-[#34483A]">
                    {rowTotal}
                  </td>
                </tr>
              );
            })}
          </tbody>

          <tfoot>
            <tr className="bg-[#E8ECE6] font-semibold text-[#303B33]">
              <td className="sticky left-0 z-10 border-r border-[#D5DBD4] bg-[#E8ECE6] px-4 py-4 text-xs uppercase tracking-wide">
                Total
              </td>

              {product.availableSizes.map((size) => {
                const sizeTotal = selectedColours.reduce(
                  (sum, colour) =>
                    sum + (quantities[colour]?.[size] ?? 0),
                  0
                );

                return (
                  <td
                    key={size}
                    className="px-2 py-4 text-center tabular-nums"
                  >
                    {sizeTotal}
                  </td>
                );
              })}

              <td className="border-l border-[#D5DBD4] px-3 py-4 text-center text-[#202925] tabular-nums">
                {totalQuantity}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Table footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D5DBD4] bg-[#F3F5F0] px-4 py-3">
        <span className="text-xs text-[#777F78]">
          Quantities are in units.
        </span>

        <span className="text-xs font-semibold text-[#536157]">
          {totalQuantity} garments configured
        </span>
      </div>
    </div>
  )}

  <p className="mt-3 text-xs leading-5 text-[#858C85]">
    On smaller screens, swipe horizontally within the table to
    view additional sizes.
  </p>
</div>


            {/* Summary */}
            <div className="mt-7 bg-[#E5E9E3] p-4 sm:mt-8 sm:p-6">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <span className="text-sm text-[#626A64]">
      Total quantity
    </span>

    <span className="text-2xl font-semibold tabular-nums">
      {totalQuantity} units
    </span>
  </div>

  <div className="mt-4 border-t border-[#CBD4CB] pt-4">
    <div className="flex justify-between gap-3 text-sm">
      <span className="text-[#626A64]">Minimum order</span>
      <span className="font-medium">{product.minimumOrder} units</span>
    </div>

    <p
      className={`mt-3 text-sm ${
        meetsMinimum ? "text-[#315D42]" : "text-[#8A6540]"
      }`}
    >
      {meetsMinimum
        ? "Minimum order requirement met."
        : `${product.minimumOrder - totalQuantity} more units needed to meet the minimum.`}
    </p>
  </div>
</div>

            <button
              type="button"
              onClick={addToBasket}
              disabled={!meetsMinimum || selectedColours.length === 0}
              className="mt-7 w-full bg-[#202925] px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-[#405449] disabled:cursor-not-allowed disabled:bg-[#A9B0AA]"
            >
              Add to Basket
            </button>

            {added && (
              <p className="mt-4 border border-[#B8C8B9] bg-[#E5E9E3] p-4 text-sm text-[#315D42]">
                Product configuration added to your basket.
              </p>
            )}

            <div className="mt-7 border-t border-[#DDE1DC] pt-5">
              <h3 className="text-sm font-semibold">
                Need a modification?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#626A64]">
                Need a different size, measurement or special garment
                modification? Contact us on WhatsApp to discuss your
                requirements.
              </p>
            </div>

            <p className="mt-6 text-xs leading-6 text-[#747C75]">
              Adding a product to your basket does not confirm an order.
              Final pricing, availability and delivery arrangements must
              be agreed with the supplier.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
