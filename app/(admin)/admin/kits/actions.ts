"use server";

import { db } from "@/db/index";
import { kitsTable } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getAllKits() {
  const kits = await db.select().from(kitsTable).orderBy(desc(kitsTable.createdAt));
  return kits;
}

export async function getKitById(id: number) {
  const kit = await db.select().from(kitsTable).where(eq(kitsTable.id, id));
  return kit[0];
}

export async function createKit(data: {
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  offerPrice?: number;
  components?: string[];
  learningOutcomes?: string[];
  testimonials?: string[];
  faqs?: string[];
}) {
  const [kit] = await db.insert(kitsTable).values({
    ...data,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath("/admin/kits");
  revalidatePath("/kits");
  return kit;
}

export async function updateKit(id: number, data: {
  slug?: string;
  name?: string;
  description?: string;
  images?: string[];
  price?: number;
  offerPrice?: number;
  components?: string[];
  learningOutcomes?: string[];
  testimonials?: string[];
  faqs?: string[];
}) {
  const [kit] = await db.update(kitsTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(kitsTable.id, id))
    .returning();
  
  revalidatePath("/admin/kits");
  revalidatePath("/kits");
  revalidatePath(`/kits/${data.slug || kit.slug}`);
  return kit;
}

export async function deleteKit(id: number) {
  const kit = await getKitById(id);
  if (!kit) {
    throw new Error("Kit not found");
  }
  
  await db.delete(kitsTable).where(eq(kitsTable.id, id));
  
  revalidatePath("/admin/kits");
  revalidatePath("/kits");
  return { success: true };
}
