"use server";

import { db } from "@/db";
import { projectPurchases, projects, usersTable, categories, authorProfiles } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export interface UserPurchase {
  id: number;
  projectId: number;
  projectTitle: string;
  projectSlug: string;
  projectFeaturedImage: string | null;
  categorySlug: string | null;
  categoryName: string | null;
  amount: number;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  authorName: string | null;
  authorSlug: string | null;
}

export interface UserPurchaseSummary {
  totalPurchased: number;
  totalSpent: number;
  premiumCount: number;
  unlockedSections: number;
}

export async function getUserPurchaseSummary(): Promise<{ success: boolean; data?: UserPurchaseSummary; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const purchases = await db
      .select({
        amount: projectPurchases.amount,
        lockCircuitDiagram: projects.lockCircuitDiagram,
        lockSourceCode: projects.lockSourceCode,
        isPaid: projects.isPaid,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .where(
        and(
          eq(projectPurchases.buyerId, dbUserId),
          eq(projectPurchases.status, "paid")
        )
      );

    const totalPurchased = purchases.length;
    const totalSpent = purchases.reduce((acc, p) => acc + (p.amount || 0), 0);
    const premiumCount = purchases.filter(p => p.isPaid).length;
    let unlockedSections = 0;
    for (const p of purchases) {
      if (p.lockCircuitDiagram) unlockedSections++;
      if (p.lockSourceCode) unlockedSections++;
    }

    return {
      success: true,
      data: {
        totalPurchased,
        totalSpent,
        premiumCount,
        unlockedSections: Math.max(unlockedSections, totalPurchased),
      },
    };
  } catch (error) {
    console.error("Error fetching user purchase summary:", error);
    return { success: false, error: "Failed to fetch purchase summary" };
  }
}

export async function getUserPurchases(): Promise<{ success: boolean; data?: UserPurchase[]; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const records = await db
      .select({
        id: projectPurchases.id,
        projectId: projectPurchases.projectId,
        projectTitle: projects.title,
        projectSlug: projects.slug,
        projectFeaturedImage: projects.featuredImage,
        categorySlug: categories.slug,
        categoryName: categories.name,
        amount: projectPurchases.amount,
        razorpayOrderId: projectPurchases.razorpayOrderId,
        razorpayPaymentId: projectPurchases.razorpayPaymentId,
        status: projectPurchases.status,
        createdAt: projectPurchases.createdAt,
        updatedAt: projectPurchases.updatedAt,
        authorName: authorProfiles.displayName,
        authorSlug: authorProfiles.slug,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(authorProfiles, eq(projects.authorId, authorProfiles.userId))
      .where(eq(projectPurchases.buyerId, dbUserId))
      .orderBy(desc(projectPurchases.createdAt));

    const data: UserPurchase[] = records.map((r) => ({
      id: r.id,
      projectId: r.projectId,
      projectTitle: r.projectTitle,
      projectSlug: r.projectSlug,
      projectFeaturedImage: r.projectFeaturedImage || null,
      categorySlug: r.categorySlug || null,
      categoryName: r.categoryName || null,
      amount: r.amount || 0,
      razorpayOrderId: r.razorpayOrderId || null,
      razorpayPaymentId: r.razorpayPaymentId || null,
      status: r.status,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      authorName: r.authorName || null,
      authorSlug: r.authorSlug || null,
    }));

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching user purchases:", error);
    return { success: false, error: "Failed to fetch purchases" };
  }
}
