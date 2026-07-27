"use server";

import { db } from "@/db";
import { categories, components, tutorials, projects, authorProfiles, usersTable } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";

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
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const data = await db
      .select({
        component: components,
        category: categories,
        author: authorProfiles,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(components.authorId, authorProfiles.userId))
      .where(eq(components.authorId, dbUserId))
      .orderBy(desc(components.createdAt));
    
    const result = data.map((d) => ({
      ...d.component,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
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
        author: authorProfiles,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(components.authorId, authorProfiles.userId))
      .where(eq(components.published, true))
      .orderBy(desc(components.createdAt));

    const result = data.map((d) => ({
      ...d.component,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published components:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

export async function getComponentById(id: number) {
  try {
    const data = await db
      .select()
      .from(components)
      .where(eq(components.id, id));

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
        author: authorProfiles,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .leftJoin(tutorials, eq(components.tutorialId, tutorials.id))
      .leftJoin(projects, eq(components.projectId, projects.id))
      .leftJoin(authorProfiles, eq(components.authorId, authorProfiles.userId))
      .where(and(eq(components.slug, slug), eq(components.published, true)));

    if (data.length === 0) return { success: false, error: "Component not found" };
    
    const result = {
      ...data[0].component,
      category: data[0].category,
      tutorial: data[0].tutorial,
      project: data[0].project,
      author: data[0].author,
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
      .orderBy(desc(components.createdAt));
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching components by category:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export async function createComponent(data: any) {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const [component] = await db.insert(components).values({
      ...data,
      content: data.content || "",
      authorId: dbUserId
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

    if (!component) return { success: false, error: "Component not found" };

    revalidatePath("/dashboard/components/posts");
    return { success: true, data: component };
  } catch (error) {
    console.error("Error updating component:", error);
    return { success: false, error: "Failed to update component" };
  }
}

export async function deleteComponent(id: number) {
  try {
    const [deletedComponent] = await db
      .delete(components)
      .where(eq(components.id, id))
      .returning();

    if (!deletedComponent) return { success: false, error: "Component not found" };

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
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const data = await db
      .select()
      .from(tutorials)
      .where(eq(tutorials.authorId, dbUserId))
      .orderBy(tutorials.title);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: "Failed to fetch tutorials" };
  }
}

export async function getProjects() {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const data = await db
      .select()
      .from(projects)
      .where(eq(projects.authorId, dbUserId))
      .orderBy(projects.title);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: "Failed to fetch projects" };
  }
}
