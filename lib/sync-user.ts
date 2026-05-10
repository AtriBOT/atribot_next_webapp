import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";

interface ClerkUser {
  id: string;
  emailAddresses: Array<{
    emailAddress: string;
  }>;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
}

export async function syncClerkUserToDatabase(clerkUser: ClerkUser) {
  try {
    const email = clerkUser.emailAddresses[0]?.emailAddress;
    
    if (!email) {
      console.error("No email found for Clerk user");
      return null;
    }

    // Check if user already exists
    const existingUsers = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.clerkId, clerkUser.id))
      .limit(1);

    if (existingUsers.length > 0) {
      // Update existing user
      const [updatedUser] = await db
        .update(usersTable)
        .set({
          email,
          firstName: clerkUser.firstName || null,
          lastName: clerkUser.lastName || null,
          imageUrl: clerkUser.imageUrl || null,
          updatedAt: new Date(),
        })
        .where(eq(usersTable.clerkId, clerkUser.id))
        .returning();

      return updatedUser;
    } else {
      // Create new user
      const [newUser] = await db
        .insert(usersTable)
        .values({
          clerkId: clerkUser.id,
          email,
          firstName: clerkUser.firstName || null,
          lastName: clerkUser.lastName || null,
          imageUrl: clerkUser.imageUrl || null,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();

      return newUser;
    }
  } catch (error) {
    console.error("Error syncing Clerk user to database:", error);
    return null;
  }
}
