import { getKitBySlug } from "@/db/index";
import { notFound } from "next/navigation";
import KitPageClient from "./KitPageClient";
import { Kit } from "../index";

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
    offerPrice: kit.offerPrice,
    components: kit.components ? (typeof kit.components === 'string' ? JSON.parse(kit.components) : kit.components) : [],
    learningOutcomes: kit.learningOutcomes ? (typeof kit.learningOutcomes === 'string' ? JSON.parse(kit.learningOutcomes) : kit.learningOutcomes) : [],
    testimonials: kit.testimonials ? (typeof kit.testimonials === 'string' ? JSON.parse(kit.testimonials) : kit.testimonials) : [],
    faqs: kit.faqs ? (typeof kit.faqs === 'string' ? JSON.parse(kit.faqs) : kit.faqs) : [],
    course: kit.course || null,
  };

  return <KitPageClient kit={parsedKit} />;
}