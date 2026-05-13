"use server";

import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { createClerkClient } from "@clerk/nextjs/server";
import { syncClerkUserToDatabase } from "@/lib/sync-user";

export async function getUsers() {
  try {
    const users = await db.select().from(usersTable).orderBy(usersTable.createdAt);
    return { success: true, data: users };
  } catch (error) {
    console.error("Error fetching users:", error);
    return { success: false, error: "Failed to fetch users" };
  }
}

export async function getUserById(id: number) {
  try {
    const user = await db.select().from(usersTable).where(eq(usersTable.id, id));
    if (user.length === 0) {
      return { success: false, error: "User not found" };
    }
    return { success: true, data: user[0] };
  } catch (error) {
    console.error("Error fetching user:", error);
    return { success: false, error: "Failed to fetch user" };
  }
}

export async function getUserByClerkId(clerkId: string) {
  try {
    const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId));
    if (user.length === 0) {
      return { success: false, error: "User not found" };
    }
    return { success: true, data: user[0] };
  } catch (error) {
    console.error("Error fetching user by clerk ID:", error);
    return { success: false, error: "Failed to fetch user" };
  }
}

export async function updateUserRole(id: number, role: string) {
  try {
    const [user] = await db
      .update(usersTable)
      .set({ role, updatedAt: new Date() })
      .where(eq(usersTable.id, id))
      .returning();
    
    revalidatePath("/admin/users");
    return { success: true, data: user };
  } catch (error) {
    console.error("Error updating user role:", error);
    return { success: false, error: "Failed to update user role" };
  }
}

export async function deleteUser(id: number) {
  try {
    await db.delete(usersTable).where(eq(usersTable.id, id));
    revalidatePath("/admin/users");
    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { success: false, error: "Failed to delete user" };
  }
}

export async function syncAllUsers() {
  try {
    const clerk = createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY });
    const { data: clerkUsers } = await clerk.users.getUserList();
    
    let syncedCount = 0;
    for (const clerkUser of clerkUsers) {
      const result = await syncClerkUserToDatabase(clerkUser as any);
      if (result) syncedCount++;
    }
    
    revalidatePath("/admin/users");
    return { success: true, count: syncedCount };
  } catch (error) {
    console.error("Error syncing all users:", error);
    return { success: false, error: "Failed to sync users" };
  }
}
