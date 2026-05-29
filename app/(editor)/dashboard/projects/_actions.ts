"use server";

import { db } from "@/db";
import { projects, tutorials, categories, tableComponents, tableTools, tableSoftware } from "@/db/schema";
import { eq, and, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Categories ---
export async function getProjectCategories() {
  try {
    const data = await db
      .select()
      .from(categories)
      .where(eq(categories.type, "project"))
      .orderBy(categories.name);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching project categories:", error);
    return { success: false, error: "Failed to fetch project categories" };
  }
}

export async function createProjectCategory(data: any) {
  try {
    const [category] = await db.insert(categories).values({ ...data, type: "project" }).returning();
    revalidatePath("/dashboard/projects/categories");
    return { success: true, data: category };
  } catch (error) {
    console.error("Error creating project category:", error);
    return { success: false, error: "Failed to create project category" };
  }
}

export async function updateProjectCategory(id: number, data: any) {
  try {
    const [category] = await db
      .update(categories)
      .set(data)
      .where(eq(categories.id, id))
      .returning();
    revalidatePath("/dashboard/projects/categories");
    return { success: true, data: category };
  } catch (error) {
    console.error("Error updating project category:", error);
    return { success: false, error: "Failed to update project category" };
  }
}

export async function deleteProjectCategory(id: number) {
  try {
    await db.delete(categories).where(eq(categories.id, id));
    revalidatePath("/dashboard/projects/categories");
    return { success: true };
  } catch (error) {
    console.error("Error deleting project category:", error);
    return { success: false, error: "Failed to delete project category" };
  }
}

// --- Projects ---
export async function getProjects() {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .orderBy(projects.createdAt);
    
    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching projects:", error);
    return { success: false, error: "Failed to fetch projects" };
  }
}

export async function getPublishedProjects() {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(eq(projects.published, true))
      .orderBy(projects.createdAt);

    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published projects:", error);
    return { success: false, error: "Failed to fetch projects" };
  }
}

export async function getProjectById(id: number) {
  try {
    const data = await db.select().from(projects).where(eq(projects.id, id));
    if (data.length === 0) return { success: false, error: "Project not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching project:", error);
    return { success: false, error: "Failed to fetch project" };
  }
}

export async function createProject(data: any) {
  try {
    const [project] = await db.insert(projects).values(data).returning();
    revalidatePath("/dashboard/projects/posts");
    return { success: true, data: project };
  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, error: "Failed to create project" };
  }
}

export async function updateProject(id: number, data: any) {
  try {
    const [project] = await db
      .update(projects)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    revalidatePath("/dashboard/projects/posts");
    return { success: true, data: project };
  } catch (error) {
    console.error("Error updating project:", error);
    return { success: false, error: "Failed to update project" };
  }
}

export async function deleteProject(id: number) {
  try {
    await db.delete(projects).where(eq(projects.id, id));
    revalidatePath("/dashboard/projects/posts");
    return { success: true };
  } catch (error) {
    console.error("Error deleting project:", error);
    return { success: false, error: "Failed to delete project" };
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(eq(projects.slug, slug));

    if (data.length === 0) return { success: false, error: "Project not found" };
    
    const project = data[0].project;
    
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

    const components = await parseReqs(project.componentsRequired, tableComponents);
    const tools = await parseReqs(project.toolsRequired, tableTools);
    const software = await parseReqs(project.softwareRequired, tableSoftware);

    // Resolve knowledge required (tutorials)
    let resolvedKnowledge: any[] = [];
    if (project.knowledgeRequired && project.knowledgeRequired.startsWith('[')) {
      try {
        const knowledgeIds = JSON.parse(project.knowledgeRequired).map((id: string) => parseInt(id)).filter((id: any) => !isNaN(id));
        if (knowledgeIds.length > 0) {
          resolvedKnowledge = await db.select().from(tutorials).where(inArray(tutorials.id, knowledgeIds));
        }
      } catch (e) {
        resolvedKnowledge = [];
      }
    }

    // Resolve circuit diagrams
    let resolvedCircuits: any[] = [];
    if (project.circuitDiagram && project.circuitDiagram.startsWith('[')) {
      try {
        resolvedCircuits = JSON.parse(project.circuitDiagram);
      } catch (e) {
        resolvedCircuits = [];
      }
    }

    // Resolve code snippets
    let resolvedCode: any[] = [];
    if (project.codeExplanation && project.codeExplanation.startsWith('[')) {
      try {
        resolvedCode = JSON.parse(project.codeExplanation);
      } catch (e) {
        resolvedCode = [];
      }
    }

    const result = {
      ...project,
      category: data[0].category,
      resolvedComponents: components,
      resolvedTools: tools,
      resolvedSoftware: software,
      resolvedKnowledge: resolvedKnowledge,
      resolvedCircuits: resolvedCircuits,
      resolvedCode: resolvedCode,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching project by slug:", error);
    return { success: false, error: "Failed to fetch project" };
  }
}

export async function getProjectsByCategory(categoryId: number) {
  try {
    const data = await db
      .select()
      .from(projects)
      .where(
        and(
          eq(projects.categoryId, categoryId),
          eq(projects.published, true)
        )
      )
      .orderBy(projects.createdAt);
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching projects by category:", error);
    return { success: false, error: "Failed to fetch projects" };
  }
}

export async function getRelatedProjectsByCategory(categoryId: number, currentProjectId: number) {
  try {
    const data = await db
      .select()
      .from(projects)
      .where(
        and(
          eq(projects.categoryId, categoryId),
          eq(projects.published, true)
        )
      )
      .limit(5);
    
    return { 
      success: true, 
      data: data.filter(p => p.id !== currentProjectId) 
    };
  } catch (error) {
    console.error("Error fetching related projects:", error);
    return { success: false, error: "Failed to fetch related projects" };
  }
}
