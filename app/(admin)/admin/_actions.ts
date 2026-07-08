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
  usersTable,
  projectSubmissions,
  coursesTable,
  badgesTable,
  userBadgesTable
} from "@/db/schema";
import { eq, desc, count, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import {
  getAllProjectSubmissions,
  updateProjectSubmission,
  createBadge,
  updateBadge,
  deleteBadge,
  getAllBadges
} from "@/db/index";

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

// --- Student Project Submissions ---
export async function getAllStudentProjectSubmissions() {
  try {
    const data = await getAllProjectSubmissions();
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching student project submissions:", error);
    return { success: false, error: "Failed to fetch submissions" };
  }
}

export async function updateStudentProjectSubmission(id: number, data: {
  status?: string;
  teacherFeedback?: string;
}) {
  try {
    const submission = await updateProjectSubmission(id, data);
    revalidatePath("/admin/student-projects");
    return { success: true, data: submission };
  } catch (error) {
    console.error("Error updating submission:", error);
    return { success: false, error: "Failed to update submission" };
  }
}

// --- Badges ---
export async function getAllBadgesAdmin() {
  try {
    const data = await getAllBadges();
    return { success: true, data };
  } catch (error) {
    console.error("Error fetching badges:", error);
    return { success: false, error: "Failed to fetch badges" };
  }
}

export async function createBadgeAdmin(data: {
  name: string;
  description: string;
  image?: string;
  type: string;
  requirementType: string;
  requirementValue: number;
  courseId?: number;
  order?: number;
}) {
  try {
    const badge = await createBadge(data);
    revalidatePath("/admin/badges");
    return { success: true, data: badge };
  } catch (error) {
    console.error("Error creating badge:", error);
    return { success: false, error: "Failed to create badge" };
  }
}

export async function updateBadgeAdmin(id: number, data: {
  name?: string;
  description?: string;
  image?: string;
  type?: string;
  requirementType?: string;
  requirementValue?: number;
  courseId?: number;
  order?: number;
}) {
  try {
    const badge = await updateBadge(id, data);
    revalidatePath("/admin/badges");
    return { success: true, data: badge };
  } catch (error) {
    console.error("Error updating badge:", error);
    return { success: false, error: "Failed to update badge" };
  }
}

export async function deleteBadgeAdmin(id: number) {
  try {
    await deleteBadge(id);
    revalidatePath("/admin/badges");
    return { success: true };
  } catch (error) {
    console.error("Error deleting badge:", error);
    return { success: false, error: "Failed to delete badge" };
  }
}
