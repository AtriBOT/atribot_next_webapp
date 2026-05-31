"use server";

import { db } from "@/db/index";
import { kitsTable, coursesTable } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getAllKits() {
  const kitsData = await db.select({
    id: kitsTable.id,
    slug: kitsTable.slug,
    name: kitsTable.name,
    description: kitsTable.description,
    images: kitsTable.images,
    price: kitsTable.price,
    offerPrice: kitsTable.offerPrice,
    badges: sql`null`.as('badges'), // Database doesn't have badges field yet
    components: kitsTable.components,
    testimonials: kitsTable.testimonials,
    faqs: kitsTable.faqs,
    order: kitsTable.order,
    courseId: kitsTable.courseId,
    createdAt: kitsTable.createdAt,
    updatedAt: kitsTable.updatedAt,
    course: {
      id: coursesTable.id,
      slug: coursesTable.slug,
      name: coursesTable.name,
      description: coursesTable.description,
      image: coursesTable.image,
      whatYouWillLearn: coursesTable.whatYouWillLearn,
      createdAt: coursesTable.createdAt,
      updatedAt: coursesTable.updatedAt
    }
  })
  .from(kitsTable)
  .leftJoin(coursesTable, eq(kitsTable.courseId, coursesTable.id))
  .orderBy(kitsTable.order);
  
  // Transform the data to include learningOutcomes from course data
  return kitsData.map(kit => ({
    ...kit,
    learningOutcomes: kit.course?.whatYouWillLearn?.map((outcome: string) => ({ title: outcome })) || null
  }));
}

export async function getKitById(id: number) {
  const kitsData = await db.select({
    id: kitsTable.id,
    slug: kitsTable.slug,
    name: kitsTable.name,
    description: kitsTable.description,
    images: kitsTable.images,
    price: kitsTable.price,
    offerPrice: kitsTable.offerPrice,
    badges: sql`null`.as('badges'), // Database doesn't have badges field yet
    components: kitsTable.components,
    testimonials: kitsTable.testimonials,
    faqs: kitsTable.faqs,
    order: kitsTable.order,
    courseId: kitsTable.courseId,
    createdAt: kitsTable.createdAt,
    updatedAt: kitsTable.updatedAt,
    course: {
      id: coursesTable.id,
      slug: coursesTable.slug,
      name: coursesTable.name,
      description: coursesTable.description,
      image: coursesTable.image,
      whatYouWillLearn: coursesTable.whatYouWillLearn,
      createdAt: coursesTable.createdAt,
      updatedAt: coursesTable.updatedAt
    }
  })
  .from(kitsTable)
  .leftJoin(coursesTable, eq(kitsTable.courseId, coursesTable.id))
  .where(eq(kitsTable.id, id));
  
  // Transform the data to include learningOutcomes from course data
  const kits = kitsData.map(kit => ({
    ...kit,
    learningOutcomes: kit.course?.whatYouWillLearn?.map((outcome: string) => ({ title: outcome })) || null
  }));
  
  return kits[0];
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
  order?: number;
}) {
  // If no order is provided, set it to the next available order
  if (data.order === undefined) {
    const allKits = await getAllKits();
    const maxOrder = Math.max(...allKits.map(k => k.order), 0);
    data.order = maxOrder + 1;
  }
  
  const [kit] = await db.insert(kitsTable).values({
    ...data,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath("/admin/store");
  revalidatePath("/store");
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
  order?: number;
  courseId?: number | null;
}) {
  const [kit] = await db.update(kitsTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(kitsTable.id, id))
    .returning();
  
  revalidatePath("/admin/store");
  revalidatePath("/store");
  revalidatePath(`/store/${data.slug || kit.slug}`);
  return kit;
}

export async function getKitByCourseId(courseId: number) {
  const kitsData = await db.select({
    id: kitsTable.id,
    slug: kitsTable.slug,
    name: kitsTable.name,
    description: kitsTable.description,
    images: kitsTable.images,
    price: kitsTable.price,
    offerPrice: kitsTable.offerPrice,
    badges: sql`null`.as('badges'), // Database doesn't have badges field yet
    components: kitsTable.components,
    testimonials: kitsTable.testimonials,
    faqs: kitsTable.faqs,
    courseId: kitsTable.courseId,
    createdAt: kitsTable.createdAt,
    updatedAt: kitsTable.updatedAt,
    course: {
      id: coursesTable.id,
      slug: coursesTable.slug,
      name: coursesTable.name,
      description: coursesTable.description,
      image: coursesTable.image,
      whatYouWillLearn: coursesTable.whatYouWillLearn,
      createdAt: coursesTable.createdAt,
      updatedAt: coursesTable.updatedAt
    }
  })
  .from(kitsTable)
  .leftJoin(coursesTable, eq(kitsTable.courseId, coursesTable.id))
  .where(eq(kitsTable.courseId, courseId));
  
  // Transform the data to include learningOutcomes from course data
  const kits = kitsData.map(kit => ({
    ...kit,
    learningOutcomes: kit.course?.whatYouWillLearn?.map((outcome: string) => ({ title: outcome })) || null
  }));
  
  return kits[0];
}

export async function deleteKit(id: number) {
  const kit = await getKitById(id);
  if (!kit) {
    throw new Error("Kit not found");
  }
  
  await db.delete(kitsTable).where(eq(kitsTable.id, id));
  
  revalidatePath("/admin/store");
  revalidatePath("/store");
  return { success: true };
}
