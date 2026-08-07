"use server";

import { db } from "@/db";
import { projects, tutorials, categories, tableComponents, tableTools, tableSoftware, authorProfiles, usersTable, projectPurchases } from "@/db/schema";
import { eq, and, inArray, desc, isNull, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@clerk/nextjs/server";

// --- Helpers ---
export async function isValidYouTubeUrl(url: string | null | undefined): Promise<boolean> {
  if (!url) return true;
  const trimmed = url.trim();
  if (!trimmed) return true;
  const patterns = [
    /^(https?:\/\/)?(www\.)?youtube\.com\/watch\?v=[\w-]{11}(&.*)?$/i,
    /^(https?:\/\/)?(www\.)?youtube\.com\/embed\/[\w-]{11}(\?.*)?$/i,
    /^(https?:\/\/)?(www\.)?youtu\.be\/[\w-]{11}(\?.*)?$/i,
    /^(https?:\/\/)?(www\.)?youtube\.com\/shorts\/[\w-]{11}(\?.*)?$/i,
  ];
  return patterns.some(p => p.test(trimmed));
}

export async function extractYouTubeId(url: string | null | undefined): Promise<string | null> {
  if (!url) return null;
  const trimmed = url.trim();
  const patterns: RegExp[] = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([\w-]{11})/i,
  ];
  for (const p of patterns) {
    const m = trimmed.match(p);
    if (m) return m[1];
  }
  return null;
}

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

// --- Purchase Helpers ---
export async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export async function hasPurchasedProject(projectId: number, userId?: number | null): Promise<boolean> {
  try {
    let resolvedUserId = userId;
    if (!resolvedUserId) {
      resolvedUserId = await getDbUserId();
    }
    if (!resolvedUserId) return false;

    const existing = await db
      .select()
      .from(projectPurchases)
      .where(
        and(
          eq(projectPurchases.projectId, projectId),
          eq(projectPurchases.buyerId, resolvedUserId),
          eq(projectPurchases.status, 'paid')
        )
      )
      .limit(1);

    return existing.length > 0;
  } catch (error) {
    console.error("Error checking project purchase:", error);
    return false;
  }
}

async function revalidatePublicProjectPaths(project?: {
  slug?: string | null;
  categoryId?: number | null;
}) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/sitemap.xml");

  if (!project?.slug) return;

  let categorySlug = "uncategorized";

  if (project.categoryId) {
    const [category] = await db
      .select({ slug: categories.slug })
      .from(categories)
      .where(eq(categories.id, project.categoryId))
      .limit(1);

    if (category?.slug) {
      categorySlug = category.slug;
    }
  }

  revalidatePath(`/projects/${categorySlug}/${project.slug}`);
}

// --- Projects ---
export async function getProjects() {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const data = await db
      .select({
        project: projects,
        category: categories,
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(eq(projects.authorId, dbUserId))
      .orderBy(desc(projects.createdAt));
    
    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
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
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(eq(projects.published, true))
      .orderBy(desc(projects.createdAt));

    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching published projects:", error);
    return { success: false, error: "Failed to fetch projects" };
  }
}

export async function getProjectById(id: number) {
  try {
    const data = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));

    if (data.length === 0) return { success: false, error: "Project not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching project:", error);
    return { success: false, error: "Failed to fetch project" };
  }
}

export async function createProject(data: any) {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    // Validate YouTube URL
    if (data.youtubeVideo && !(await isValidYouTubeUrl(data.youtubeVideo))) {
      return { success: false, error: "Invalid YouTube URL" };
    }

    // Validate monetization fields
    const isPaid = Boolean(data.isPaid);
    let price = parseInt(data.price) || 0;
    const lockCircuitDiagram = data.lockCircuitDiagram === undefined ? true : Boolean(data.lockCircuitDiagram);
    const lockSourceCode = data.lockSourceCode === undefined ? true : Boolean(data.lockSourceCode);
    const isFeatured = Boolean(data.isFeatured);
    const isBest = Boolean(data.isBest);

    if (isPaid && price <= 0) {
      return { success: false, error: "Premium projects require a price greater than 0" };
    }
    if (!isPaid) {
      price = 0;
    }

    const [project] = await db.insert(projects).values({
      ...data,
      authorId: dbUserId,
      isPaid,
      price,
      lockCircuitDiagram,
      lockSourceCode,
      isFeatured,
      isBest,
    }).returning();
    revalidatePath("/dashboard/projects/posts");
    await revalidatePublicProjectPaths(project);
    return { success: true, data: project };
  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, error: "Failed to create project" };
  }
}

export async function updateProject(id: number, data: any) {
  try {
    // Validate YouTube URL
    if (data.youtubeVideo !== undefined && !(await isValidYouTubeUrl(data.youtubeVideo))) {
      return { success: false, error: "Invalid YouTube URL" };
    }

    // Validate monetization fields
    let isPaid: boolean | undefined;
    let price: number | undefined;
    let lockCircuitDiagram: boolean | undefined;
    let lockSourceCode: boolean | undefined;
    let isFeatured: boolean | undefined;
    let isBest: boolean | undefined;

    if (data.isPaid !== undefined) {
      isPaid = Boolean(data.isPaid);
    }
    if (data.price !== undefined) {
      price = parseInt(data.price) || 0;
    }
    if (data.lockCircuitDiagram !== undefined) {
      lockCircuitDiagram = Boolean(data.lockCircuitDiagram);
    }
    if (data.lockSourceCode !== undefined) {
      lockSourceCode = Boolean(data.lockSourceCode);
    }
    if (data.isFeatured !== undefined) {
      isFeatured = Boolean(data.isFeatured);
    }
    if (data.isBest !== undefined) {
      isBest = Boolean(data.isBest);
    }

    // If isPaid is being set or price provided, validate together
    if (isPaid !== undefined || price !== undefined) {
      const current = await db.select().from(projects).where(eq(projects.id, id)).limit(1);
      if (current.length === 0) return { success: false, error: "Project not found" };
      const existing = current[0];
      const finalIsPaid = isPaid !== undefined ? isPaid : existing.isPaid;
      const finalPrice = price !== undefined ? price : existing.price;
      if (finalIsPaid && finalPrice <= 0) {
        return { success: false, error: "Premium projects require a price greater than 0" };
      }
      if (!finalIsPaid) {
        price = 0;
      }
    }

    const updateData: any = {
      ...data,
      updatedAt: new Date(),
    };
    if (isPaid !== undefined) updateData.isPaid = isPaid;
    if (price !== undefined) updateData.price = price;
    if (lockCircuitDiagram !== undefined) updateData.lockCircuitDiagram = lockCircuitDiagram;
    if (lockSourceCode !== undefined) updateData.lockSourceCode = lockSourceCode;
    if (isFeatured !== undefined) updateData.isFeatured = isFeatured;
    if (isBest !== undefined) updateData.isBest = isBest;

    const [project] = await db
      .update(projects)
      .set(updateData)
      .where(eq(projects.id, id))
      .returning();

    if (!project) return { success: false, error: "Project not found" };

    revalidatePath("/dashboard/projects/posts");
    await revalidatePublicProjectPaths(project);
    return { success: true, data: project };
  } catch (error) {
    console.error("Error updating project:", error);
    return { success: false, error: "Failed to update project" };
  }
}

export async function deleteProject(id: number) {
  try {
    const [deletedProject] = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();

    if (!deletedProject) return { success: false, error: "Project not found" };

    revalidatePath("/dashboard/projects/posts");
    await revalidatePublicProjectPaths(deletedProject);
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
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(and(eq(projects.slug, slug), eq(projects.published, true)));

    if (data.length === 0) return { success: false, error: "Project not found" };
    
    const project = data[0].project;
    const author = data[0].author;
    
    // Check purchase for current user
    const currentUserId = await getDbUserId();
    const purchased = currentUserId ? await hasPurchasedProject(project.id, currentUserId) : false;
    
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
          const tutorialsData = await db
            .select({
              tutorial: tutorials,
              category: categories,
            })
            .from(tutorials)
            .leftJoin(categories, eq(tutorials.categoryId, categories.id))
            .where(inArray(tutorials.id, knowledgeIds));
          
          resolvedKnowledge = tutorialsData.map(d => ({
            ...d.tutorial,
            category: d.category,
            categorySlug: d.category?.slug,
          }));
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

    // Extract YouTube ID for embed
    const youtubeId = await extractYouTubeId(project.youtubeVideo);

    const result = {
      ...project,
      category: data[0].category,
      author: author,
      resolvedComponents: components,
      resolvedTools: tools,
      resolvedSoftware: software,
      resolvedKnowledge: resolvedKnowledge,
      resolvedCircuits: resolvedCircuits,
      resolvedCode: resolvedCode,
      youtubeId,
      purchased,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching project by slug:", error);
    return { success: false, error: "Failed to fetch project" };
  }
}

export async function getAllTutorials() {
  try {
    const data = await db
      .select({
        id: tutorials.id,
        title: tutorials.title,
        slug: tutorials.slug,
        featuredImage: tutorials.featuredImage,
      })
      .from(tutorials)
      .orderBy(tutorials.title);
    
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching all tutorials:", error);
    return { success: false, error: "Failed to fetch tutorials" };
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
      .orderBy(desc(projects.createdAt));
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

export async function getFeaturedProject() {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(
        and(
          eq(projects.published, true),
          eq(projects.isFeatured, true)
        )
      )
      .orderBy(desc(projects.createdAt))
      .limit(1);

    if (data.length === 0) return { success: true, data: null };

    const result = {
      ...data[0].project,
      categorySlug: data[0].category?.slug,
      categoryName: data[0].category?.name,
      author: data[0].author,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching featured project:", error);
    return { success: false, error: "Failed to fetch featured project" };
  }
}

export async function getRandomProject() {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(eq(projects.published, true))
      .orderBy(sql`RANDOM()`)
      .limit(1);

    if (data.length === 0) return { success: true, data: null };

    const result = {
      ...data[0].project,
      categorySlug: data[0].category?.slug,
      categoryName: data[0].category?.name,
      author: data[0].author,
    };

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching random project:", error);
    return { success: false, error: "Failed to fetch random project" };
  }
}

export async function getBestProjects(limit: number = 6) {
  try {
    const data = await db
      .select({
        project: projects,
        category: categories,
        author: authorProfiles,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(
        and(
          eq(projects.published, true),
          eq(projects.isBest, true)
        )
      )
      .orderBy(desc(projects.createdAt))
      .limit(limit);

    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching best projects:", error);
    return { success: false, error: "Failed to fetch best projects" };
  }
}

export async function getPublishedProjectsByCategory() {
  try {
    const categoriesResult = await getProjectCategories();
    const projectCategories = (categoriesResult.success && categoriesResult.data) ? categoriesResult.data : [];

    const projectsResult = await getPublishedProjects();
    const allProjects = (projectsResult.success && projectsResult.data) ? projectsResult.data : [];

    const grouped: Record<string, {
      category: { id: number; name: string; slug: string; description: string | null } | null;
      projects: typeof allProjects;
    }> = {};

    for (const cat of projectCategories) {
      grouped[cat.slug] = {
        category: { id: cat.id, name: cat.name, slug: cat.slug, description: cat.description },
        projects: allProjects.filter(p => p.categorySlug === cat.slug),
      };
    }

    const uncategorizedProjects = allProjects.filter(p => !p.categorySlug);
    if (uncategorizedProjects.length > 0) {
      grouped["uncategorized"] = {
        category: { id: 0, name: "Uncategorized", slug: "uncategorized", description: null },
        projects: uncategorizedProjects,
      };
    }

    const result = Object.entries(grouped)
      .filter(([_, g]) => g.projects.length > 0)
      .map(([slug, g]) => ({
        slug,
        category: g.category,
        projects: g.projects,
      }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching projects by category:", error);
    return { success: false, error: "Failed to fetch projects by category" };
  }
}
