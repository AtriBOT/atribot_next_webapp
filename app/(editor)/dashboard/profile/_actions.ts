"use server";

import { db } from "@/db";
import { authorProfiles, usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

async function getDbUser() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;
  
  const user = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
  return user[0] || null;
}

function normalizeAuthorSlug(value: string | null | undefined): string {
  if (!value) return "author";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || "author";
}

export async function getMyProfile() {
  try {
    const user = await getDbUser();
    if (!user) return { success: false, error: "User not found" };

    const profile = await db.select().from(authorProfiles).where(eq(authorProfiles.userId, user.id)).limit(1);
    
    if (profile.length === 0) {
      // Return basic info from user table if profile doesn't exist
      return { 
        success: true, 
        data: {
          userId: user.id,
          displayName: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email.split('@')[0],
          avatar: user.imageUrl || "",
          slug: normalizeAuthorSlug(user.firstName),
          bio: "",
          shortBio: "",
          website: "",
          twitter: "",
          linkedin: "",
          github: "",
          youtube: "",
          isNew: true
        } 
      };
    }
    
    return { success: true, data: profile[0] };
  } catch (error) {
    console.error("Error fetching profile:", error);
    return { success: false, error: "Failed to fetch profile" };
  }
}

export async function updateMyProfile(data: any) {
  try {
    const user = await getDbUser();
    if (!user) return { success: false, error: "User not found" };

    const normalizedSlug = normalizeAuthorSlug(data.slug || data.displayName);
    const saveData = {
      ...data,
      slug: normalizedSlug,
    };

    const existingProfile = await db.select().from(authorProfiles).where(eq(authorProfiles.userId, user.id)).limit(1);

    if (existingProfile.length === 0) {
      // Create new profile
      const [newProfile] = await db.insert(authorProfiles).values({
        ...saveData,
        userId: user.id,
        updatedAt: new Date()
      }).returning();
      revalidatePath("/dashboard/profile");
      revalidatePath(`/authors/${newProfile.slug}`);
      return { success: true, data: newProfile };
    } else {
      // Update existing profile
      const [updatedProfile] = await db
        .update(authorProfiles)
        .set({
          ...saveData,
          updatedAt: new Date()
        })
        .where(eq(authorProfiles.userId, user.id))
        .returning();
      revalidatePath("/dashboard/profile");
      revalidatePath(`/authors/${updatedProfile.slug}`);
      revalidatePath(`/authors/${existingProfile[0].slug}`);
      return { success: true, data: updatedProfile };
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
