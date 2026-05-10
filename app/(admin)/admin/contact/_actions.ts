"use server";

import { db } from "@/db";
import { contactsTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function getContacts() {
  try {
    const contacts = await db.select().from(contactsTable).orderBy(contactsTable.createdAt);
    return { success: true, data: contacts };
  } catch (error) {
    console.error("Error fetching contacts:", error);
    return { success: false, error: "Failed to fetch contacts" };
  }
}

export async function getContactById(id: number) {
  try {
    const contact = await db.select().from(contactsTable).where(eq(contactsTable.id, id));
    if (contact.length === 0) {
      return { success: false, error: "Contact not found" };
    }
    return { success: true, data: contact[0] };
  } catch (error) {
    console.error("Error fetching contact:", error);
    return { success: false, error: "Failed to fetch contact" };
  }
}

export async function markAsRead(id: number) {
  try {
    const [contact] = await db
      .update(contactsTable)
      .set({ isRead: true })
      .where(eq(contactsTable.id, id))
      .returning();
    
    revalidatePath("/admin/contact");
    return { success: true, data: contact };
  } catch (error) {
    console.error("Error marking contact as read:", error);
    return { success: false, error: "Failed to mark contact as read" };
  }
}

export async function updateContactStatus(id: number, status: string) {
  try {
    const [contact] = await db
      .update(contactsTable)
      .set({ status })
      .where(eq(contactsTable.id, id))
      .returning();
    
    revalidatePath("/admin/contact");
    return { success: true, data: contact };
  } catch (error) {
    console.error("Error updating contact status:", error);
    return { success: false, error: "Failed to update contact status" };
  }
}

export async function deleteContact(id: number) {
  try {
    await db.delete(contactsTable).where(eq(contactsTable.id, id));
    revalidatePath("/admin/contact");
    return { success: true };
  } catch (error) {
    console.error("Error deleting contact:", error);
    return { success: false, error: "Failed to delete contact" };
  }
}
