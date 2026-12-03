"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ApparelCategory } from "@/config/apparelCatagories";

type CategoryCarouselProps = {
  categories: ApparelCategory[];
  variant?: "auto" | "manual";
  direction?: "left" | "right";
  title?: string;
};

export default function CategoryCarousel({
  categories,
  variant = "auto",
  direction = "left",
  title,
}: CategoryCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  const renderCard = (
    category: ApparelCategory,
    duplicate = false
  ) => (
    <Link
      key={`${category.id}-${duplicate ? "duplicate" : "original"}`}
      href={`/preview/apparel/products?category=${category.slug}`}
      tabIndex={duplicate ? -1 : undefined}
      className="category-carousel__card group"
    >
      <div
        role="img"
        aria-label={category.name}
        className="category-carousel__image"
        style={{
          backgroundImage: `url("${category.image}")`,
        }}
      />

      <div className="category-carousel__overlay" />

      <div className="category-carousel__content">
        <h3>{category.name}</h3>

        <p>{category.description}</p>

        <span className="category-carousel__link">
          Explore range <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );

  return (
    <section className="category-carousel-section">
      {title && (
        <div className="category-carousel__heading">
          <h2>{title}</h2>

          {variant === "manual" && (
            <div className="category-carousel__controls">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Previous categories"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Next categories"
              >
                →
              </button>
            </div>
          )}
        </div>
      )}

      <div
        ref={scrollRef}
        className={`category-carousel__viewport ${
          variant === "auto" ? "is-auto" : "is-manual"
        }`}
      >
        <div
          className={`category-carousel__track ${
            variant === "auto"
              ? `is-animated direction-${direction}`
              : "is-static"
          }`}
        >
          {categories.map((category) => renderCard(category))}

          {variant === "auto" && (
            <div
              className="category-carousel__duplicate"
              aria-hidden="true"
            >
              {categories.map((category) =>
                renderCard(category, true)
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}