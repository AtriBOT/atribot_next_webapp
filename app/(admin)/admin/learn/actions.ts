"use server";

import { db } from "@/db/index";
import { coursesTable } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getAllCourses() {
  const courses = await db.select({
    id: coursesTable.id,
    slug: coursesTable.slug,
    name: coursesTable.name,
    description: coursesTable.description,
    image: coursesTable.image,
    whatYouWillLearn: coursesTable.whatYouWillLearn,
    createdAt: coursesTable.createdAt,
    updatedAt: coursesTable.updatedAt
  }).from(coursesTable).orderBy(desc(coursesTable.createdAt));
  return courses;
}

export async function getCourseById(id: number) {
  const course = await db.select().from(coursesTable).where(eq(coursesTable.id, id));
  return course[0];
}

export async function createCourse(data: {
  slug: string;
  name: string;
  description: string;
  image?: string;
  whatYouWillLearn?: string[];
}) {
  const [course] = await db.insert(coursesTable).values({
    ...data,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  return course;
}

export async function updateCourse(id: number, data: {
  slug?: string;
  name?: string;
  description?: string;
  image?: string;
  whatYouWillLearn?: string[];
}) {
  const [course] = await db.update(coursesTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(coursesTable.id, id))
    .returning();
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  revalidatePath(`/learn/${data.slug || course.slug}`);
  return course;
}

export async function deleteCourse(id: number) {
  const course = await getCourseById(id);
  if (!course) {
    throw new Error("Course not found");
  }
  
  await db.delete(coursesTable).where(eq(coursesTable.id, id));
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  return { success: true };
}
