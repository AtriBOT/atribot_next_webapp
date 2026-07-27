"use server";

import { db } from "@/db";
import { projectPurchases, projects, usersTable, categories, authorProfiles, studentProfilesTable } from "@/db/schema";
import { eq, and, desc, inArray } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;

  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export interface PurchasedProject {
  purchaseId: number;
  projectId: number;
  projectTitle: string;
  projectSlug: string;
  projectFeaturedImage: string | null;
  projectExcerpt: string | null;
  projectPrice: number;
  isPaid: boolean;
  lockCircuitDiagram: boolean;
  lockSourceCode: boolean;
  categorySlug: string | null;
  categoryName: string | null;
  authorName: string | null;
  authorSlug: string | null;
  authorAvatar: string | null;
  purchaseAmount: number;
  purchasedAt: Date;
  razorpayPaymentId: string | null;
}

export interface LibraryStats {
  totalProjects: number;
  totalSpent: number;
  unlockedDiagrams: number;
  unlockedCodeRepos: number;
  totalSavings: number;
}

export async function getPurchasedProjectsLibrary(): Promise<{ success: boolean; data?: PurchasedProject[]; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const records = await db
      .select({
        purchaseId: projectPurchases.id,
        projectId: projects.id,
        projectTitle: projects.title,
        projectSlug: projects.slug,
        projectFeaturedImage: projects.featuredImage,
        projectExcerpt: projects.excerpt,
        projectPrice: projects.price,
        isPaid: projects.isPaid,
        lockCircuitDiagram: projects.lockCircuitDiagram,
        lockSourceCode: projects.lockSourceCode,
        categorySlug: categories.slug,
        categoryName: categories.name,
        authorName: authorProfiles.displayName,
        authorSlug: authorProfiles.slug,
        authorAvatar: authorProfiles.avatar,
        purchaseAmount: projectPurchases.amount,
        purchasedAt: projectPurchases.createdAt,
        razorpayPaymentId: projectPurchases.razorpayPaymentId,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(
        and(
          eq(projectPurchases.buyerId, dbUserId),
          eq(projectPurchases.status, "paid"),
          eq(projects.published, true)
        )
      )
      .orderBy(desc(projectPurchases.createdAt));

    let data: PurchasedProject[] = records.map((r) => ({
      purchaseId: r.purchaseId,
      projectId: r.projectId,
      projectTitle: r.projectTitle,
      projectSlug: r.projectSlug,
      projectFeaturedImage: r.projectFeaturedImage || null,
      projectExcerpt: r.projectExcerpt || null,
      projectPrice: r.projectPrice || 0,
      isPaid: r.isPaid,
      lockCircuitDiagram: r.lockCircuitDiagram,
      lockSourceCode: r.lockSourceCode,
      categorySlug: r.categorySlug || null,
      categoryName: r.categoryName || null,
      authorName: r.authorName || null,
      authorSlug: r.authorSlug || null,
      authorAvatar: r.authorAvatar || null,
      purchaseAmount: r.purchaseAmount || 0,
      purchasedAt: r.purchasedAt,
      razorpayPaymentId: r.razorpayPaymentId || null,
    }));

    if (data.length === 0) {
      try {
        const studentProfile = await db
          .select()
          .from(studentProfilesTable)
          .where(eq(studentProfilesTable.userId, dbUserId))
          .limit(1);

        if (studentProfile[0] && (studentProfile[0] as any).purchasedProjects) {
          const purchasedProjectsRaw = (studentProfile[0] as any).purchasedProjects;
          let projectIds: number[] = [];

          if (typeof purchasedProjectsRaw === "string") {
            try {
              projectIds = JSON.parse(purchasedProjectsRaw);
            } catch {
              projectIds = purchasedProjectsRaw
                .split(",")
                .map((s: string) => parseInt(s.trim()))
                .filter((n: number) => !isNaN(n));
            }
          } else if (Array.isArray(purchasedProjectsRaw)) {
            projectIds = purchasedProjectsRaw
              .map((id: any) => typeof id === "number" ? id : parseInt(String(id)))
              .filter((n: number) => !isNaN(n));
          }

          if (projectIds.length > 0) {
            const fallbackRecords = await db
              .select({
                projectId: projects.id,
                projectTitle: projects.title,
                projectSlug: projects.slug,
                projectFeaturedImage: projects.featuredImage,
                projectExcerpt: projects.excerpt,
                projectPrice: projects.price,
                isPaid: projects.isPaid,
                lockCircuitDiagram: projects.lockCircuitDiagram,
                lockSourceCode: projects.lockSourceCode,
                categorySlug: categories.slug,
                categoryName: categories.name,
                authorName: authorProfiles.displayName,
                authorSlug: authorProfiles.slug,
                authorAvatar: authorProfiles.avatar,
              })
              .from(projects)
              .leftJoin(categories, eq(projects.categoryId, categories.id))
              .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
              .where(
                and(
                  inArray(projects.id, projectIds),
                  eq(projects.published, true)
                )
              );

            const now = new Date();
            data = fallbackRecords.map((r, idx) => ({
              purchaseId: -1 - idx,
              projectId: r.projectId,
              projectTitle: r.projectTitle,
              projectSlug: r.projectSlug,
              projectFeaturedImage: r.projectFeaturedImage || null,
              projectExcerpt: r.projectExcerpt || null,
              projectPrice: r.projectPrice || 0,
              isPaid: r.isPaid,
              lockCircuitDiagram: r.lockCircuitDiagram,
              lockSourceCode: r.lockSourceCode,
              categorySlug: r.categorySlug || null,
              categoryName: r.categoryName || null,
              authorName: r.authorName || null,
              authorSlug: r.authorSlug || null,
              authorAvatar: r.authorAvatar || null,
              purchaseAmount: r.projectPrice || 0,
              purchasedAt: now,
              razorpayPaymentId: null,
            }));
          }
        }
      } catch (fallbackError) {
        console.warn("Fallback purchasedProjects lookup failed:", fallbackError);
      }
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching purchased projects library:", error);
    return { success: false, error: "Failed to fetch purchased projects" };
  }
}

export async function getPurchasedLibraryStats(): Promise<{ success: boolean; data?: LibraryStats; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const purchases = await db
      .select({
        purchaseAmount: projectPurchases.amount,
        lockCircuitDiagram: projects.lockCircuitDiagram,
        lockSourceCode: projects.lockSourceCode,
        projectPrice: projects.price,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .where(
        and(
          eq(projectPurchases.buyerId, dbUserId),
          eq(projectPurchases.status, "paid"),
          eq(projects.published, true)
        )
      );

    const totalProjects = purchases.length;
    const totalSpent = purchases.reduce((acc, p) => acc + (p.purchaseAmount || 0), 0);
    const unlockedDiagrams = purchases.filter((p) => p.lockCircuitDiagram).length;
    const unlockedCodeRepos = purchases.filter((p) => p.lockSourceCode).length;
    const totalSavings = purchases.reduce((acc, p) => acc + (p.projectPrice || 0) * 0.2, 0);

    let finalStats = {
      totalProjects,
      totalSpent,
      unlockedDiagrams,
      unlockedCodeRepos,
      totalSavings,
    };

    if (totalProjects === 0) {
      try {
        const studentProfile = await db
          .select()
          .from(studentProfilesTable)
          .where(eq(studentProfilesTable.userId, dbUserId))
          .limit(1);

        if (studentProfile[0] && (studentProfile[0] as any).purchasedProjects) {
          const purchasedProjectsRaw = (studentProfile[0] as any).purchasedProjects;
          let projectIds: number[] = [];

          if (typeof purchasedProjectsRaw === "string") {
            try {
              projectIds = JSON.parse(purchasedProjectsRaw);
            } catch {
              projectIds = purchasedProjectsRaw
                .split(",")
                .map((s: string) => parseInt(s.trim()))
                .filter((n: number) => !isNaN(n));
            }
          } else if (Array.isArray(purchasedProjectsRaw)) {
            projectIds = purchasedProjectsRaw
              .map((id: any) => typeof id === "number" ? id : parseInt(String(id)))
              .filter((n: number) => !isNaN(n));
          }

          if (projectIds.length > 0) {
            const fallbackProjects = await db
              .select({
                lockCircuitDiagram: projects.lockCircuitDiagram,
                lockSourceCode: projects.lockSourceCode,
                projectPrice: projects.price,
              })
              .from(projects)
              .where(
                and(
                  inArray(projects.id, projectIds),
                  eq(projects.published, true)
                )
              );

            finalStats = {
              totalProjects: fallbackProjects.length,
              totalSpent: fallbackProjects.reduce((acc, p) => acc + (p.projectPrice || 0), 0),
              unlockedDiagrams: fallbackProjects.filter((p) => p.lockCircuitDiagram).length,
              unlockedCodeRepos: fallbackProjects.filter((p) => p.lockSourceCode).length,
              totalSavings: fallbackProjects.reduce((acc, p) => acc + (p.projectPrice || 0) * 0.2, 0),
            };
          }
        }
      } catch (fallbackError) {
        console.warn("Fallback stats lookup failed:", fallbackError);
      }
    }

    return { success: true, data: finalStats };
  } catch (error) {
    console.error("Error fetching purchased library stats:", error);
    return { success: false, error: "Failed to fetch library stats" };
  }
}
