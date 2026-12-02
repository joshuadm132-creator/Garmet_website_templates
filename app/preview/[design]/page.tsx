import { notFound } from "next/navigation";
import type { DesignId } from "@/config/site";

import BoutiqueHome from "@/components/designs/BoutiqueHome";
import StudioHome from "@/components/designs/StudioHome";
import ApparelHome from "@/components/designs/ApparelHome";

const designPages = {
  boutique: BoutiqueHome,
  studio: StudioHome,
  apparel: ApparelHome,
};

export const instant = false;

export function generateStaticParams() {
  return Object.keys(designPages).map((design) => ({ design }));
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ design: string }>;
}) {
  const { design } = await params;

  if (!Object.keys(designPages).includes(design)) {
    notFound();
  }

  const SelectedDesign = designPages[design as DesignId];

  return <SelectedDesign />;
}
