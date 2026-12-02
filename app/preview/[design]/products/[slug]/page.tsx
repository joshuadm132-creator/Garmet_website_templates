import { notFound } from "next/navigation";
import { Suspense } from "react";
import { apparelProducts } from "@/config/apparelProducts";
import { products } from "@/config/products";
import ApparelProductDetail from "@/components/designs/apparel/ApparelProductDetails";
import BoutiqueProductDetail from "@/components/designs/boutique/BoutiqueProductDetail";

type Props = {
  params: Promise<{ design: string; slug: string }>;
};

export function generateStaticParams() {
return [
    ...products.map((product) => ({
      design: "boutique",
      slug: product.slug,
    })),
    ...apparelProducts.map((product) => ({
      design: "apparel",
      slug: product.slug,
    })),
  ];
}


// Parent: NOT async, does NOT await params
export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading product…</p>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

// Child: awaits params, throws notFound, renders the product
async function ProductDetail({ params }: Props) {
  const { design, slug } = await params;

  if (design === "boutique") {
    const product = products.find((item) => item.slug === slug);

    if (!product) notFound();

    return <BoutiqueProductDetail product={product} />;
  }

  if (design === "apparel") {
    const product = apparelProducts.find((item) => item.slug === slug);

    if (!product) notFound();

    return <ApparelProductDetail product={product} />;
  }

  notFound();
}