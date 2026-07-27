"use server";

import { db } from "@/db";
import { projectPurchases, projects, usersTable, authorProfiles, categories } from "@/db/schema";
import { eq, and, desc, sum, count, gt } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

async function getDbUserId() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0]?.id || null;
}

export interface EditorEarningsSummary {
  totalSales: number;
  totalRevenue: number;
  totalEarnings: number;
  totalPlatformFee: number;
  totalPurchases: number;
  averageOrderValue: number;
}

export interface EditorSaleRecord {
  id: number;
  projectId: number;
  projectTitle: string;
  projectSlug: string;
  categorySlug: string | null;
  buyerId: number;
  buyerName: string | null;
  buyerEmail: string | null;
  amount: number;
  creatorEarning: number;
  platformFee: number;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  status: string;
  createdAt: Date;
}

export interface EditorProjectPerformance {
  projectId: number;
  projectTitle: string;
  projectSlug: string;
  categorySlug: string | null;
  salesCount: number;
  revenue: number;
  earnings: number;
}

const CREATOR_SHARE = 0.80;
const PLATFORM_SHARE = 0.20;

export async function getEditorEarningsSummary(): Promise<{ success: boolean; data?: EditorEarningsSummary; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const paidPurchases = await db
      .select({
        amount: projectPurchases.amount,
        projectId: projectPurchases.projectId,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .where(
        and(
          eq(projects.authorId, dbUserId),
          eq(projectPurchases.status, "paid")
        )
      );

    const totalRevenue = paidPurchases.reduce((acc, p) => acc + (p.amount || 0), 0);
    const totalPurchases = paidPurchases.length;
    const totalEarnings = Math.round(totalRevenue * CREATOR_SHARE * 100) / 100;
    const totalPlatformFee = Math.round(totalRevenue * PLATFORM_SHARE * 100) / 100;

    const uniqueProjectIds = new Set(paidPurchases.map(p => p.projectId)).size;

    return {
      success: true,
      data: {
        totalSales: uniqueProjectIds,
        totalRevenue,
        totalEarnings,
        totalPlatformFee,
        totalPurchases,
        averageOrderValue: totalPurchases > 0 ? Math.round((totalRevenue / totalPurchases) * 100) / 100 : 0,
      },
    };
  } catch (error) {
    console.error("Error fetching editor earnings summary:", error);
    return { success: false, error: "Failed to fetch earnings summary" };
  }
}

export async function getEditorSalesRecords(): Promise<{ success: boolean; data?: EditorSaleRecord[]; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const records = await db
      .select({
        id: projectPurchases.id,
        projectId: projectPurchases.projectId,
        projectTitle: projects.title,
        projectSlug: projects.slug,
        categorySlug: categories.slug,
        buyerId: projectPurchases.buyerId,
        buyerFirstName: usersTable.firstName,
        buyerLastName: usersTable.lastName,
        buyerEmail: usersTable.email,
        amount: projectPurchases.amount,
        razorpayOrderId: projectPurchases.razorpayOrderId,
        razorpayPaymentId: projectPurchases.razorpayPaymentId,
        status: projectPurchases.status,
        createdAt: projectPurchases.createdAt,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .leftJoin(usersTable, eq(projectPurchases.buyerId, usersTable.id))
      .where(eq(projects.authorId, dbUserId))
      .orderBy(desc(projectPurchases.createdAt));

    const data: EditorSaleRecord[] = records.map((r) => ({
      id: r.id,
      projectId: r.projectId,
      projectTitle: r.projectTitle,
      projectSlug: r.projectSlug,
      categorySlug: r.categorySlug || null,
      buyerId: r.buyerId,
      buyerName: [r.buyerFirstName, r.buyerLastName].filter(Boolean).join(" ").trim() || null,
      buyerEmail: r.buyerEmail || null,
      amount: r.amount || 0,
      creatorEarning: Math.round((r.amount || 0) * CREATOR_SHARE * 100) / 100,
      platformFee: Math.round((r.amount || 0) * PLATFORM_SHARE * 100) / 100,
      razorpayOrderId: r.razorpayOrderId || null,
      razorpayPaymentId: r.razorpayPaymentId || null,
      status: r.status,
      createdAt: r.createdAt,
    }));

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching editor sales records:", error);
    return { success: false, error: "Failed to fetch sales records" };
  }
}

export async function getEditorProjectPerformance(): Promise<{ success: boolean; data?: EditorProjectPerformance[]; error?: string }> {
  try {
    const dbUserId = await getDbUserId();
    if (!dbUserId) return { success: false, error: "User not found" };

    const allProjects = await db
      .select({
        projectId: projects.id,
        projectTitle: projects.title,
        projectSlug: projects.slug,
        categorySlug: categories.slug,
        isPaid: projects.isPaid,
        price: projects.price,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(eq(projects.authorId, dbUserId));

    const paidPurchases = await db
      .select({
        projectId: projectPurchases.projectId,
        amount: projectPurchases.amount,
      })
      .from(projectPurchases)
      .innerJoin(projects, eq(projectPurchases.projectId, projects.id))
      .where(
        and(
          eq(projects.authorId, dbUserId),
          eq(projectPurchases.status, "paid")
        )
      );

    const performanceMap = new Map<number, { salesCount: number; revenue: number }>();
    for (const p of paidPurchases) {
      const existing = performanceMap.get(p.projectId) || { salesCount: 0, revenue: 0 };
      existing.salesCount += 1;
      existing.revenue += p.amount || 0;
      performanceMap.set(p.projectId, existing);
    }

    const data: EditorProjectPerformance[] = allProjects
      .map((proj) => {
        const perf = performanceMap.get(proj.projectId) || { salesCount: 0, revenue: 0 };
        return {
          projectId: proj.projectId,
          projectTitle: proj.projectTitle,
          projectSlug: proj.projectSlug,
          categorySlug: proj.categorySlug || null,
          salesCount: perf.salesCount,
          revenue: perf.revenue,
          earnings: Math.round(perf.revenue * CREATOR_SHARE * 100) / 100,
        };
      })
      .sort((a, b) => b.revenue - a.revenue);

    return { success: true, data };
  } catch (error) {
    console.error("Error fetching editor project performance:", error);
    return { success: false, error: "Failed to fetch project performance" };
  }
}

