"use server";

import { db } from "@/db";
import { tutorials, categories, tableComponents, tableTools, tableSoftware } from "@/db/schema";
import { eq, and, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Categories ---
export async function getCategories(type?: string) {
  try {
    let query = db.select().from(categories);
    if (type) {
      query = query.where(eq(categories.type, type)) as any;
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
    const [category] = await db.insert(categories).values(data).returning();
    revalidatePath("/dashboard/tutorials/categories");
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
    revalidatePath("/dashboard/tutorials/categories");
    return { success: true, data: category };
  } catch (error) {
    console.error("Error updating category:", error);
    return { success: false, error: "Failed to update category" };
  }
}

export async function deleteCategory(id: number) {
  try {
    await db.delete(categories).where(eq(categories.id, id));
    revalidatePath("/dashboard/tutorials/categories");
    return { success: true };
  } catch (error) {
    console.error("Error deleting category:", error);
    return { success: false, error: "Failed to delete category" };
  }
}

// --- Tutorials ---
export async function getTutorials() {
  try {
    const data = await db
      .select({
        tutorial: tutorials,
        category: categories,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .orderBy(tutorials.createdAt);
    
    const result = data.map((d) => ({
      ...d.tutorial,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching tutorials:", error);
    return { success: false, error: "Failed to fetch tutorials" };
  }
}

export async function getPublishedTutorials() {
  try {
    const data = await db
      .select({
        tutorial: tutorials,
        category: categories,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .where(eq(tutorials.published, true))
      .orderBy(tutorials.createdAt);

    const result = data.map((d) => ({
      ...d.tutorial,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published tutorials:", error);
    return { success: false, error: "Failed to fetch tutorials" };
  }
}

export async function getTutorialById(id: number) {
  try {
    const data = await db.select().from(tutorials).where(eq(tutorials.id, id));
    if (data.length === 0) return { success: false, error: "Tutorial not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching tutorial:", error);
    return { success: false, error: "Failed to fetch tutorial" };
  }
}

export async function createTutorial(data: any) {
  try {
    const [tutorial] = await db.insert(tutorials).values(data).returning();
    revalidatePath("/dashboard/tutorials/posts");
    return { success: true, data: tutorial };
  } catch (error) {
    console.error("Error creating tutorial:", error);
    return { success: false, error: "Failed to create tutorial" };
  }
}

export async function updateTutorial(id: number, data: any) {
  try {
    const [tutorial] = await db
      .update(tutorials)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(tutorials.id, id))
      .returning();
    revalidatePath("/dashboard/tutorials/posts");
    return { success: true, data: tutorial };
  } catch (error) {
    console.error("Error updating tutorial:", error);
    return { success: false, error: "Failed to update tutorial" };
  }
}

export async function deleteTutorial(id: number) {
  try {
    await db.delete(tutorials).where(eq(tutorials.id, id));
    revalidatePath("/dashboard/tutorials/posts");
    return { success: true };
  } catch (error) {
    console.error("Error deleting tutorial:", error);
    return { success: false, error: "Failed to delete tutorial" };
  }
}

export async function getTutorialBySlug(slug: string) {
  try {
    const data = await db
      .select({
        tutorial: tutorials,
        category: categories,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .where(eq(tutorials.slug, slug));

    if (data.length === 0) return { success: false, error: "Tutorial not found" };
    
    const tutorial = data[0].tutorial;
    
    // Resolve requirements
    const parseReqs = async (jsonStr: string | null, table: any) => {
      if (!jsonStr || !jsonStr.startsWith('[')) return null;
      try {
        const reqs = JSON.parse(jsonStr);
        if (reqs.length === 0) return null;
        
        const ids = reqs.map((r: any) => parseInt(r.itemId)).filter((id: any) => !isNaN(id));
        if (ids.length === 0) return reqs;

        const items = await db.select().from(table).where(inArray(table.id, ids));
        
        return reqs.map((r: any) => {
          const item = items.find(i => i.id.toString() === r.itemId);
          return { ...r, item };
        });
      } catch (e) {
        return null;
      }
    };

    const components = await parseReqs(tutorial.componentsRequired, tableComponents);
    const tools = await parseReqs(tutorial.toolsRequired, tableTools);
    const software = await parseReqs(tutorial.softwareRequired, tableSoftware);

    // Resolve circuit diagrams
    let resolvedCircuits: string[] = [];
    if (tutorial.circuitDiagram && tutorial.circuitDiagram.startsWith('[')) {
      try {
        resolvedCircuits = JSON.parse(tutorial.circuitDiagram);
      } catch (e) {
        resolvedCircuits = [];
      }
    }

    // Resolve code snippets
    let resolvedCode: any[] = [];
    if (tutorial.codeExplanation && tutorial.codeExplanation.startsWith('[')) {
      try {
        resolvedCode = JSON.parse(tutorial.codeExplanation);
      } catch (e) {
        resolvedCode = [];
      }
    }

    const result = {
      ...tutorial,
      category: data[0].category,
      resolvedComponents: components,
      resolvedTools: tools,
      resolvedSoftware: software,
      resolvedCircuits: resolvedCircuits,
      resolvedCode: resolvedCode,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching tutorial by slug:", error);
    return { success: false, error: "Failed to fetch tutorial" };
  }
}

export async function getTutorialsByCategory(categoryId: number) {
  try {
    const data = await db
      .select()
      .from(tutorials)
      .where(
        and(
          eq(tutorials.categoryId, categoryId),
          eq(tutorials.published, true)
        )
      )
      .orderBy(tutorials.createdAt);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching tutorials by category:", error);
    return { success: false, error: "Failed to fetch tutorials" };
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

export async function getRelatedTutorialsByCategory(categoryId: number, currentTutorialId: number) {
  try {
    const data = await db
      .select()
      .from(tutorials)
      .where(
        and(
          eq(tutorials.categoryId, categoryId),
          eq(tutorials.published, true)
        )
      )
      .limit(5);
    
    return { 
      success: true, 
      data: data.filter(t => t.id !== currentTutorialId) 
    };
  } catch (error) {
    console.error("Error fetching related tutorials:", error);
    return { success: false, error: "Failed to fetch related tutorials" };
  }
}
