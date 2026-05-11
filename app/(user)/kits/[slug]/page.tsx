import { getKitBySlug } from "@/db/index";
import { notFound } from "next/navigation";
import KitPageClient from "./KitPageClient";
import { Kit } from "../kits";

export default async function KitPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const kit = await getKitBySlug(resolvedParams.slug);

  if (!kit) {
    notFound();
  }

  // Parse JSON fields from the database
  const parsedKit: Kit = {
    id: kit.id,
    slug: kit.slug,
    name: kit.name,
    description: kit.description,
    images: kit.images,
    price: kit.price,
    badges: kit.badges || [],
    components: kit.components ? kit.components.map((c: string) => JSON.parse(c)) : [],
    learningOutcomes: kit.learningOutcomes ? kit.learningOutcomes.map((l: string) => JSON.parse(l)) : [],
    testimonials: kit.testimonials ? kit.testimonials.map((t: string) => JSON.parse(t)) : [],
    faqs: kit.faqs ? kit.faqs.map((f: string) => JSON.parse(f)) : [],
  };

  return <KitPageClient kit={parsedKit} />;
}