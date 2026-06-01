"use server";

import { db } from "@/db";
import { tutorials, projects, components, categories, usersTable } from "@/db/schema";
import { eq, count, desc, sql } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export interface DashboardStats {
  totalPosts: number;
  categories: number;
  tutorials: number;
  projects: number;
  components: number;
}

export interface RecentPost {
  id: number;
  title: string;
  createdAt: Date;
  type: string;
}

export async function getDashboardStats(): Promise<{ success: boolean; data?: DashboardStats; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const [tutorialCount] = await db
      .select({ count: count() })
      .from(tutorials)
      .where(eq(tutorials.authorId, dbUserId));

    const [projectCount] = await db
      .select({ count: count() })
      .from(projects)
      .where(eq(projects.authorId, dbUserId));

    const [componentCount] = await db
      .select({ count: count() })
      .from(components)
      .where(eq(components.authorId, dbUserId));

    const [categoryCount] = await db
      .select({ count: count() })
      .from(categories);

    return {
      success: true,
      data: {
        totalPosts: (tutorialCount?.count || 0) + (projectCount?.count || 0) + (componentCount?.count || 0),
        categories: categoryCount?.count || 0,
        tutorials: tutorialCount?.count || 0,
        projects: projectCount?.count || 0,
        components: componentCount?.count || 0,
      },
    };
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return { success: false, error: "Failed to fetch stats" };
  }
}

export async function getRecentPosts(): Promise<{ success: boolean; data?: RecentPost[]; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const [latestTutorials, latestProjects, latestComponents] = await Promise.all([
      db.select({ id: tutorials.id, title: tutorials.title, createdAt: tutorials.createdAt, type: sql<string>`'Tutorial'` }).from(tutorials).where(eq(tutorials.authorId, dbUserId)).orderBy(desc(tutorials.createdAt)).limit(5),
      db.select({ id: projects.id, title: projects.title, createdAt: projects.createdAt, type: sql<string>`'Project'` }).from(projects).where(eq(projects.authorId, dbUserId)).orderBy(desc(projects.createdAt)).limit(5),
      db.select({ id: components.id, title: components.title, createdAt: components.createdAt, type: sql<string>`'Component'` }).from(components).where(eq(components.authorId, dbUserId)).orderBy(desc(components.createdAt)).limit(5),
    ]);

    const allPosts = [...latestTutorials, ...latestProjects, ...latestComponents]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5) as RecentPost[];

    return { success: true, data: allPosts };
  } catch (error) {
    console.error("Error fetching recent posts:", error);
    return { success: false, error: "Failed to fetch recent posts" };
  }
}
