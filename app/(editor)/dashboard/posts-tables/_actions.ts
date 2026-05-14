"use server";

import { db } from "@/db";
import { tableComponents, tableTools, tableSoftware } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// --- Components ---
export async function getTableComponents() {
  try {
    const components = await db.select().from(tableComponents).orderBy(tableComponents.createdAt);
    return { success: true, data: components };
  } catch (error) {
    console.error("Error fetching table components:", error);
    return { success: false, error: "Failed to fetch table components" };
  }
}

export async function createTableComponent(data: any) {
  try {
    const [component] = await db.insert(tableComponents).values(data).returning();
    revalidatePath("/dashboard/posts-tables/components");
    return { success: true, data: component };
  } catch (error) {
    console.error("Error creating table component:", error);
    return { success: false, error: "Failed to create table component" };
  }
}

export async function updateTableComponent(id: number, data: any) {
  try {
    const [component] = await db
      .update(tableComponents)
      .set(data)
      .where(eq(tableComponents.id, id))
      .returning();
    revalidatePath("/dashboard/posts-tables/components");
    return { success: true, data: component };
  } catch (error) {
    console.error("Error updating table component:", error);
    return { success: false, error: "Failed to update table component" };
  }
}

export async function deleteTableComponent(id: number) {
  try {
    await db.delete(tableComponents).where(eq(tableComponents.id, id));
    revalidatePath("/dashboard/posts-tables/components");
    return { success: true };
  } catch (error) {
    console.error("Error deleting table component:", error);
    return { success: false, error: "Failed to delete table component" };
  }
}

// --- Tools ---
export async function getTableTools() {
  try {
    const tools = await db.select().from(tableTools).orderBy(tableTools.createdAt);
    return { success: true, data: tools };
  } catch (error) {
    console.error("Error fetching table tools:", error);
    return { success: false, error: "Failed to fetch table tools" };
  }
}

export async function createTableTool(data: any) {
  try {
    const [tool] = await db.insert(tableTools).values(data).returning();
    revalidatePath("/dashboard/posts-tables/tools");
    return { success: true, data: tool };
  } catch (error) {
    console.error("Error creating table tool:", error);
    return { success: false, error: "Failed to create table tool" };
  }
}

export async function updateTableTool(id: number, data: any) {
  try {
    const [tool] = await db
      .update(tableTools)
      .set(data)
      .where(eq(tableTools.id, id))
      .returning();
    revalidatePath("/dashboard/posts-tables/tools");
    return { success: true, data: tool };
  } catch (error) {
    console.error("Error updating table tool:", error);
    return { success: false, error: "Failed to update table tool" };
  }
}

export async function deleteTableTool(id: number) {
  try {
    await db.delete(tableTools).where(eq(tableTools.id, id));
    revalidatePath("/dashboard/posts-tables/tools");
    return { success: true };
  } catch (error) {
    console.error("Error deleting table tool:", error);
    return { success: false, error: "Failed to delete table tool" };
  }
}

// --- Software ---
export async function getTableSoftware() {
  try {
    const software = await db.select().from(tableSoftware).orderBy(tableSoftware.createdAt);
    return { success: true, data: software };
  } catch (error) {
    console.error("Error fetching table software:", error);
    return { success: false, error: "Failed to fetch table software" };
  }
}

export async function createTableSoftware(data: any) {
  try {
    const [item] = await db.insert(tableSoftware).values(data).returning();
    revalidatePath("/dashboard/posts-tables/software");
    return { success: true, data: item };
  } catch (error) {
    console.error("Error creating table software:", error);
    return { success: false, error: "Failed to create table software" };
  }
}

export async function updateTableSoftware(id: number, data: any) {
  try {
    const [item] = await db
      .update(tableSoftware)
      .set(data)
      .where(eq(tableSoftware.id, id))
      .returning();
    revalidatePath("/dashboard/posts-tables/software");
    return { success: true, data: item };
  } catch (error) {
    console.error("Error updating table software:", error);
    return { success: false, error: "Failed to update table software" };
  }
}

export async function deleteTableSoftware(id: number) {
  try {
    await db.delete(tableSoftware).where(eq(tableSoftware.id, id));
    revalidatePath("/dashboard/posts-tables/software");
    return { success: true };
  } catch (error) {
    console.error("Error deleting table software:", error);
    return { success: false, error: "Failed to delete table software" };
  }
}
