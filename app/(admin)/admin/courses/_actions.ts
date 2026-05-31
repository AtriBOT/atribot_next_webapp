"use server";

import { db } from "@/db";
import { coursesTable, lessonsTable } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Course Actions ---

export async function getCourses() {
  return await db.select().from(coursesTable).orderBy(asc(coursesTable.order));
}

export const getAllCourses = getCourses;

export async function getCourseById(id: number) {
  const courses = await db.select().from(coursesTable).where(eq(coursesTable.id, id));
  return courses[0] || null;
}

export async function createCourse(data: any) {
  const result = await db.insert(coursesTable).values({
    ...data,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath("/admin/courses");
  return result[0];
}

export async function updateCourse(id: number, data: any) {
  const result = await db.update(coursesTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(coursesTable.id, id))
    .returning();
  
  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${id}/edit`);
  return result[0];
}

export async function updateCoursesOrder(updates: { id: number; order: number }[]) {
  const results = await Promise.all(
    updates.map((update) =>
      db.update(coursesTable)
        .set({ order: update.order, updatedAt: new Date() })
        .where(eq(coursesTable.id, update.id))
        .returning()
    )
  );
  
  revalidatePath("/admin/courses");
  return results.map(r => r[0]);
}

export async function deleteCourse(id: number) {
  // First delete all lessons associated with the course
  await db.delete(lessonsTable).where(eq(lessonsTable.courseId, id));
  
  const result = await db.delete(coursesTable)
    .where(eq(coursesTable.id, id))
    .returning();
  
  revalidatePath("/admin/courses");
  return result[0];
}

// --- Lesson Actions ---

export async function getLessons(courseId: number) {
  return await db.select()
    .from(lessonsTable)
    .where(eq(lessonsTable.courseId, courseId))
    .orderBy(asc(lessonsTable.order));
}

export const getLessonsByCourseId = getLessons;

export async function getLessonById(id: number) {
  const lessons = await db.select().from(lessonsTable).where(eq(lessonsTable.id, id));
  return lessons[0] || null;
}

export async function createLesson(courseId: number, data: any) {
  const result = await db.insert(lessonsTable).values({
    ...data,
    courseId,
    updatedAt: new Date(),
  }).returning();
  
  revalidatePath(`/admin/courses/${courseId}/lessons`);
  return result[0];
}

export async function updateLesson(id: number, courseId: number, data: any) {
  const result = await db.update(lessonsTable)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(lessonsTable.id, id))
    .returning();
  
  revalidatePath(`/admin/courses/${courseId}/lessons`);
  revalidatePath(`/admin/courses/${courseId}/lessons/${id}/edit`);
  return result[0];
}

export async function updateLessonsOrder(courseId: number, updates: { id: number; order: number }[]) {
  const results = await Promise.all(
    updates.map((update) =>
      db.update(lessonsTable)
        .set({ order: update.order, updatedAt: new Date() })
        .where(eq(lessonsTable.id, update.id))
        .returning()
    )
  );
  
  revalidatePath(`/admin/courses/${courseId}/lessons`);
  return results.map(r => r[0]);
}

export async function deleteLesson(id: number, courseId: number) {
  const result = await db.delete(lessonsTable)
    .where(eq(lessonsTable.id, id))
    .returning();
  
  revalidatePath(`/admin/courses/${courseId}/lessons`);
  return result[0];
}
