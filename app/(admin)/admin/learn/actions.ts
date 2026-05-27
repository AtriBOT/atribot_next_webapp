"use server";

import { db } from "@/db/index";
import { coursesTable, lessonsTable } from "@/db/schema";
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
    order: coursesTable.order,
    createdAt: coursesTable.createdAt,
    updatedAt: coursesTable.updatedAt
  }).from(coursesTable).orderBy(coursesTable.order);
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
  order?: number;
}) {
  // If no order is provided, set it to the next available order
  if (data.order === undefined) {
    const allCourses = await getAllCourses();
    const maxOrder = Math.max(...allCourses.map(c => c.order), 0);
    data.order = maxOrder + 1;
  }
  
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
  order?: number;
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

export async function updateLessonsOrder(updates: { id: number, order: number }[]) {
  try {
    await Promise.all(
      updates.map(update => 
        db.update(lessonsTable)
          .set({ order: update.order, updatedAt: new Date() })
          .where(eq(lessonsTable.id, update.id))
      )
    );
    
    revalidatePath("/admin/learn");
    revalidatePath("/learn");
    return { success: true };
  } catch (error) {
    console.error("Error updating lessons order:", error);
    return { success: false, error: "Failed to update order" };
  }
}

// Lesson management functions
export async function getAllLessons() {
  const lessons = await db.select({
    id: lessonsTable.id,
    courseId: lessonsTable.courseId,
    order: lessonsTable.order,
    title: lessonsTable.title,
    description: lessonsTable.description,
    image: lessonsTable.image,
    duration: lessonsTable.duration,
    videoUrl: lessonsTable.videoUrl,
    isPremium: lessonsTable.isPremium,
    createdAt: lessonsTable.createdAt,
    updatedAt: lessonsTable.updatedAt
  }).from(lessonsTable).orderBy(lessonsTable.order);
  return lessons;
}

export async function getLessonsByCourseId(courseId: number) {
  const lessons = await db.select({
    id: lessonsTable.id,
    courseId: lessonsTable.courseId,
    order: lessonsTable.order,
    title: lessonsTable.title,
    description: lessonsTable.description,
    image: lessonsTable.image,
    duration: lessonsTable.duration,
    videoUrl: lessonsTable.videoUrl,
    isPremium: lessonsTable.isPremium,
    createdAt: lessonsTable.createdAt,
    updatedAt: lessonsTable.updatedAt
  }).from(lessonsTable)
    .where(eq(lessonsTable.courseId, courseId))
    .orderBy(lessonsTable.order);
  return lessons;
}

export async function createLesson(data: {
  courseId: number;
  order: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  videoUrl?: string;
  isPremium?: boolean;
}) {
  const [lesson] = await db.insert(lessonsTable).values({
    ...data,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  return lesson;
}

export async function getLessonById(id: number) {
  const lesson = await db.select().from(lessonsTable).where(eq(lessonsTable.id, id));
  return lesson[0];
}

export async function updateLesson(id: number, data: {
  courseId?: number;
  order?: number;
  title?: string;
  description?: string;
  image?: string;
  duration?: string;
  videoUrl?: string;
  isPremium?: boolean;
}) {
  const [lesson] = await db.update(lessonsTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(lessonsTable.id, id))
    .returning();
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  return lesson;
}

export async function deleteLesson(id: number) {
  const lesson = await getLessonById(id);
  if (!lesson) {
    throw new Error("Lesson not found");
  }
  
  await db.delete(lessonsTable).where(eq(lessonsTable.id, id));
  
  revalidatePath("/admin/learn");
  revalidatePath("/learn");
  return { success: true };
}
