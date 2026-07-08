
"use server";

import { db } from "@/db";
import { usersTable, studentProfilesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

async function getDbUser() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;

  const user = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.clerkId, clerkId))
    .limit(1);
  return user[0] || null;
}

export async function updateStudentProfileAction(data: {
  firstName?: string;
  surname?: string;
  dateOfBirth?: string;
  gender?: string;
  class?: string;
  schoolName?: string;
  parentName?: string;
  parentRelationship?: string;
  parentMobileNumber?: string;
  studentImageUrl?: string;
  currentLevel?: number;
  onboardingComplete?: boolean;
}) {
  try {
    const user = await getDbUser();
    if (!user) return { success: false, error: "User not found" };

    const existingProfile = await db
      .select()
      .from(studentProfilesTable)
      .where(eq(studentProfilesTable.userId, user.id))
      .limit(1);

    if (existingProfile.length === 0) {
      return {
        success: false,
        error: "Student profile not found, please refresh and try again",
      };
    }

    const [updatedProfile] = await db
      .update(studentProfilesTable)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(studentProfilesTable.userId, user.id))
      .returning();
    revalidatePath("/student/profile");
    return { success: true, data: updatedProfile };
  } catch (error) {
    console.error("Error updating student profile:", error);
    return { success: false, error: "Failed to update profile" };
  }
}
