"use server";

import { db } from "@/db";
import { 
  tutorials, 
  projects, 
  components, 
  categories, 
  tableComponents, 
  tableTools, 
  tableSoftware, 
  authorProfiles, 
  usersTable 
} from "@/db/schema";
import { eq, desc, count } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Stats ---
export async function getDashboardStats() {
  try {
    const [tutorialCount, projectCount, componentCount, userCount] = await Promise.all([
      db.select({ value: count() }).from(tutorials),
      db.select({ value: count() }).from(projects),
      db.select({ value: count() }).from(components),
      db.select({ value: count() }).from(usersTable),
    ]);

    return {
      success: true,
      data: {
        tutorials: tutorialCount[0].value,
        projects: projectCount[0].value,
        components: componentCount[0].value,
        users: userCount[0].value,
      },
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return { success: false, error: "Failed to fetch stats" };
  }
}

// --- Tutorials ---
export async function getAllTutorials() {
  try {
    const data = await db
      .select({
        tutorial: tutorials,
        category: categories,
        author: authorProfiles,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(tutorials.authorId, authorProfiles.userId))
      .orderBy(desc(tutorials.createdAt));
    
    const result = data.map((d) => ({
      ...d.tutorial,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching all tutorials:", error);
    return { success: false, error: "Failed to fetch tutorials" };
  }
}

// --- Projects ---
export async function getAllProjects() {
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
      .orderBy(desc(projects.createdAt));
    
    const result = data.map((d) => ({
      ...d.project,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching all projects:", error);
    return { success: false, error: "Failed to fetch projects" };
  }
}

// --- Components ---
export async function getAllComponents() {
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
      .orderBy(desc(components.createdAt));
    
    const result = data.map((d) => ({
      ...d.component,
      categorySlug: d.category?.slug,
      categoryName: d.category?.name,
      author: d.author,
    }));

    return { success: true, data: result };
  } catch (error) {
    console.error("Error fetching all components:", error);
    return { success: false, error: "Failed to fetch components" };
  }
}

// --- Posts Tables Data ---
export async function getPostsTablesData() {
  try {
    const [comps, tools, soft] = await Promise.all([
      db.select().from(tableComponents).orderBy(desc(tableComponents.createdAt)),
      db.select().from(tableTools).orderBy(desc(tableTools.createdAt)),
      db.select().from(tableSoftware).orderBy(desc(tableSoftware.createdAt)),
    ]);

    return {
      success: true,
      data: {
        components: comps,
        tools: tools,
        software: soft,
      },
    };
  } catch (error) {
    console.error("Error fetching posts tables data:", error);
    return { success: false, error: "Failed to fetch data" };
  }
}
