"use server";

import { db } from "@/db";
import { simulations, categories, lessonsTable } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Helper Actions ---

export async function getCategories(type?: string) {
  try {
    let query = db.select().from(categories);
    if (type) {
      // @ts-ignore
      query = query.where(eq(categories.type, type));
    }
    const data = await query.orderBy(categories.name);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { success: false, error: "Failed to fetch categories" };
  }
}

export async function createCategory(data: any) {
  try {
    console.log("Creating category with data:", data);
    const [category] = await db.insert(categories).values({ 
      name: data.name, 
      slug: data.slug, 
      description: data.description,
      type: "simulation" 
    }).returning();
    revalidatePath("/admin/simulations");
    revalidatePath("/admin/simulations/categories");
    return { success: true, data: category };
  } catch (error: any) {
    console.error("Error creating simulation category:", error);
    
    // Check for duplicate slug error
    if (error.code === '23505' && error.constraint === 'categories_slug_unique') {
      return { success: false, error: "A category with this slug already exists. Please choose a different name or slug." };
    }
    
    return { success: false, error: error.message || "Failed to create simulation category" };
  }
}

export async function updateCategory(id: number, data: any) {
  try {
    console.log("Updating category with id:", id, "data:", data);
    const [category] = await db
      .update(categories)
      .set({
        name: data.name,
        slug: data.slug,
        description: data.description,
      })
      .where(eq(categories.id, id))
      .returning();
    revalidatePath("/admin/simulations");
    revalidatePath("/admin/simulations/categories");
    return { success: true, data: category };
  } catch (error: any) {
    console.error("Error updating simulation category:", error);
    
    // Check for duplicate slug error
    if (error.code === '23505' && error.constraint === 'categories_slug_unique') {
      return { success: false, error: "A category with this slug already exists. Please choose a different name or slug." };
    }
    
    return { success: false, error: error.message || "Failed to update simulation category" };
  }
}

export async function deleteCategory(id: number) {
  try {
    console.log("Deleting category with id:", id);
    await db.delete(categories).where(eq(categories.id, id));
    revalidatePath("/admin/simulations");
    revalidatePath("/admin/simulations/categories");
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting simulation category:", error);
    return { success: false, error: error.message || "Failed to delete simulation category" };
  }
}

export async function getLessons() {
  return db.select().from(lessonsTable);
}

export async function getCategoryBySlug(slug: string) {
  try {
    const data = await db.select().from(categories).where(eq(categories.slug, slug));
    if (data.length === 0) return { success: false, error: "Category not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching category by slug:", error);
    return { success: false, error: "Failed to fetch category" };
  }
}

// --- Simulation Actions ---

export async function getSimulations() {
  const data = await db
    .select({
      simulation: simulations,
      category: categories,
      lesson: lessonsTable,
    })
    .from(simulations)
    .leftJoin(categories, eq(simulations.categoryId, categories.id))
    .leftJoin(lessonsTable, eq(simulations.lessonId, lessonsTable.id))
    .orderBy(desc(simulations.createdAt));

  return data.map((d) => ({
    ...d.simulation,
    category: d.category,
    lesson: d.lesson,
  }));
}

export async function getPublishedSimulations() {
  try {
    const data = await db
      .select({
        simulation: simulations,
        category: categories,
        lesson: lessonsTable,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .leftJoin(lessonsTable, eq(simulations.lessonId, lessonsTable.id))
      .where(eq(simulations.published, true))
      .orderBy(desc(simulations.createdAt));

    const result = data.map((d) => ({
      ...d.simulation,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      lesson: d.lesson,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published simulations:", error);
    return { success: false, error: "Failed to fetch simulations" };
  }
}

export async function getSimulationsByCategory(categoryId: number) {
  try {
    const data = await db
      .select()
      .from(simulations)
      .where(
        and(
          eq(simulations.categoryId, categoryId),
          eq(simulations.published, true)
        )
      )
      .orderBy(desc(simulations.createdAt));

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching simulations by category:", error);
    return { success: false, error: "Failed to fetch simulations" };
  }
}

export async function getSimulationById(id: number) {
  const data = await db.select().from(simulations).where(eq(simulations.id, id));
  return data[0] || null;
}

export async function getSimulationBySlug(slug: string) {
  try {
    const data = await db
      .select({
        simulation: simulations,
        category: categories,
        lesson: lessonsTable,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .leftJoin(lessonsTable, eq(simulations.lessonId, lessonsTable.id))
      .where(and(eq(simulations.slug, slug), eq(simulations.published, true)));

    if (data.length === 0) return { success: false, error: "Simulation not found" };

    return {
      success: true,
      data: {
        ...data[0].simulation,
        category: data[0].category,
        lesson: data[0].lesson,
      }
    };
  } catch (error) {
    console.error("Error fetching simulation by slug:", error);
    return { success: false, error: "Failed to fetch simulation" };
  }
}

export async function getSimulationByLessonId(lessonId: number) {
  try {
    const data = await db
      .select({
        simulation: simulations,
        category: categories,
        lesson: lessonsTable,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .leftJoin(lessonsTable, eq(simulations.lessonId, lessonsTable.id))
      .where(and(
        eq(simulations.lessonId, lessonId),
        eq(simulations.published, true)
      ));

    if (data.length === 0) return { success: false, error: "Simulation not found" };

    return {
      success: true,
      data: {
        ...data[0].simulation,
        category: data[0].category,
        lesson: data[0].lesson,
      }
    };
  } catch (error) {
    console.error("Error fetching simulation by lessonId:", error);
    return { success: false, error: "Failed to fetch simulation" };
  }
}

async function revalidatePublicSimulationPaths(simulation?: {
  slug?: string | null;
  categoryId?: number | null;
}) {
  revalidatePath("/");
  revalidatePath("/simulations");
  revalidatePath("/sitemap.xml");

  let categorySlug: string | undefined;

  if (simulation?.categoryId) {
    const [category] = await db
      .select({ slug: categories.slug })
      .from(categories)
      .where(eq(categories.id, simulation.categoryId))
      .limit(1);

    categorySlug = category?.slug;
  }

  if (categorySlug) {
    revalidatePath(`/simulations/${categorySlug}`);
  }

  if (categorySlug && simulation?.slug) {
    revalidatePath(`/simulations/${categorySlug}/${simulation.slug}`);
  }
}

export async function createSimulation(data: any) {
  const [simulation] = await db.insert(simulations).values({
    ...data,
    updatedAt: new Date(),
  }).returning();

  revalidatePath("/admin/simulations");
  await revalidatePublicSimulationPaths(simulation);
  return simulation;
}

export async function updateSimulation(id: number, data: any) {
  const [simulation] = await db
    .update(simulations)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(simulations.id, id))
    .returning();

  revalidatePath("/admin/simulations");
  revalidatePath(`/admin/simulations/${id}/edit`);
  await revalidatePublicSimulationPaths(simulation);
  return simulation;
}

export async function deleteSimulation(id: number) {
  const [deleted] = await db
    .delete(simulations)
    .where(eq(simulations.id, id))
    .returning();

  revalidatePath("/admin/simulations");
  await revalidatePublicSimulationPaths(deleted);
  return { success: true };
}
