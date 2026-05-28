"use server";

import { db } from "@/db";
import { categories, components, tutorials, projects } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Categories ---
export async function getCategories(type?: string) {
  try {
    let query = db.select().from(categories);
    if (type) {
      // @ts-ignore
      query = query.where(eq(categories.type, type));
    }
    const data = await query.orderBy(categories.createdAt);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { success: false, error: "Failed to fetch categories" };
  }
}

export async function createCategory(data: any) {
  try {
    const [category] = await db.insert(categories).values(data).returning();
    revalidatePath("/dashboard/components/categories");
    return { success: true, data: category };
  } catch (error) {
    console.error("Error creating category:", error);
    return { success: false, error: "Failed to create category" };
  }
}

export async function updateCategory(id: number, data: any) {
  try {
    const [category] = await db
      .update(categories)
      .set(data)
      .where(eq(categories.id, id))
      .returning();
    revalidatePath("/dashboard/components/categories");
    return { success: true, data: category };
  } catch (error) {
    console.error("Error updating category:", error);
    return { success: false, error: "Failed to update category" };
  }
}

export async function deleteCategory(id: number) {
  try {
    await db.delete(categories).where(eq(categories.id, id));
    revalidatePath("/dashboard/components/categories");
    return { success: true };
  } catch (error) {
    console.error("Error deleting category:", error);
    return { success: false, error: "Failed to delete category" };
  }
}

// --- Components ---
export async function getComponents() {
  try {
    const data = await db
      .select({
        component: components,
        category: categories,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .orderBy(components.createdAt);
    
    const result = data.map((d) => ({
      ...d.component,
      categorySlug: d.category?.slug,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching components:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

export async function getPublishedComponents() {
  try {
    const data = await db
      .select({
        component: components,
        category: categories,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .where(eq(components.published, true))
      .orderBy(components.createdAt);

    const result = data.map((d) => ({
      ...d.component,
      categorySlug: d.category?.slug,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published components:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

export async function getComponentById(id: number) {
  try {
    const data = await db.select().from(components).where(eq(components.id, id));
    if (data.length === 0) return { success: false, error: "Component not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching component:", error);
    return { success: false, error: "Failed to fetch component" };
  }
}

export async function getComponentBySlug(slug: string) {
  try {
    const data = await db
      .select({
        component: components,
        category: categories,
        tutorial: tutorials,
        project: projects,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .leftJoin(tutorials, eq(components.tutorialId, tutorials.id))
      .leftJoin(projects, eq(components.projectId, projects.id))
      .where(eq(components.slug, slug));

    if (data.length === 0) return { success: false, error: "Component not found" };
    
    const result = {
      ...data[0].component,
      category: data[0].category,
      tutorial: data[0].tutorial,
      project: data[0].project,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching component by slug:", error);
    return { success: false, error: "Failed to fetch component" };
  }
}

export async function getRelatedComponentsByCategory(categoryId: number, currentComponentId: number) {
  try {
    const data = await db
      .select()
      .from(components)
      .where(
        and(
          eq(components.categoryId, categoryId),
          eq(components.published, true)
        )
      )
      .limit(5);
    
    // Filter out current component and return
    return { 
      success: true, 
      data: data.filter(c => c.id !== currentComponentId) 
    };
  } catch (error) {
    console.error("Error fetching related components:", error);
    return { success: false, error: "Failed to fetch related components" };
  }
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

export async function getComponentsByCategory(categoryId: number) {
  try {
    const data = await db
      .select()
      .from(components)
      .where(
        and(
          eq(components.categoryId, categoryId),
          eq(components.published, true)
        )
      )
      .orderBy(components.createdAt);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching components by category:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

export async function createComponent(data: any) {
  try {
    const [component] = await db.insert(components).values({
      ...data,
      content: data.content || "",
    }).returning();
    revalidatePath("/dashboard/components/posts");
    return { success: true, data: component };
  } catch (error) {
    console.error("Error creating component:", error);
    return { success: false, error: "Failed to create component" };
  }
}

export async function updateComponent(id: number, data: any) {
  try {
    const [component] = await db
      .update(components)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(components.id, id))
      .returning();
    revalidatePath("/dashboard/components/posts");
    return { success: true, data: component };
  } catch (error) {
    console.error("Error updating component:", error);
    return { success: false, error: "Failed to update component" };
  }
}

export async function deleteComponent(id: number) {
  try {
    await db.delete(components).where(eq(components.id, id));
    revalidatePath("/dashboard/components/posts");
    return { success: true };
  } catch (error) {
    console.error("Error deleting component:", error);
    return { success: false, error: "Failed to delete component" };
  }
}

// --- Helpers for Tutorial/Project Links ---
export async function getTutorials() {
  try {
    const data = await db.select().from(tutorials).orderBy(tutorials.title);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: "Failed to fetch tutorials" };
  }
}

export async function getProjects() {
  try {
    const data = await db.select().from(projects).orderBy(projects.title);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: "Failed to fetch projects" };
  }
}
