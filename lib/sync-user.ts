import { db } from "@/db";
import { usersTable } from "@/db/schema";
import { eq, or } from "drizzle-orm";

interface ClerkUser {
  id: string;
  emailAddresses: Array<{
    emailAddress: string;
  }>;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
}

type UserRow = typeof usersTable.$inferSelect;

function isUniqueViolation(error: unknown): boolean {
  if (!error) return false;
  const msg =
    typeof error === "string"
      ? error
      : (error as { message?: string; code?: string }).message ??
        (error as { code?: string }).code ??
        "";
  return (
    msg.includes("23505") ||
    msg.includes("duplicate key") ||
    msg.toLowerCase().includes("unique")
  );
}

export async function syncClerkUserToDatabase(
  clerkUser: ClerkUser
): Promise<UserRow | null> {
  const clerkIdShort = clerkUser.id.slice(0, 10);
  const email = clerkUser.emailAddresses[0]?.emailAddress;

  if (!email) {
    console.error("[sync-user] No email found for Clerk user");
    return null;
  }

  const emailShort = email.slice(0, 20);
  const userFields = {
    firstName: clerkUser.firstName || null,
    lastName: clerkUser.lastName || null,
    imageUrl: clerkUser.imageUrl || null,
  };

  try {
    console.log(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=start`
    );

    console.log(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=find-by-clerkId`
    );
    const byClerkId = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.clerkId, clerkUser.id))
      .limit(1);

    if (byClerkId.length > 0) {
      console.log(
        `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=update-by-clerkId`
      );
      const [updated] = await db
        .update(usersTable)
        .set({
          email,
          ...userFields,
          updatedAt: new Date(),
        })
        .where(eq(usersTable.clerkId, clerkUser.id))
        .returning();
      return updated ?? null;
    }

    console.log(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=find-by-email`
    );
    const byEmail = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    if (byEmail.length > 0) {
      console.log(
        `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=merge-by-email`
      );
      const [updated] = await db
        .update(usersTable)
        .set({
          clerkId: clerkUser.id,
          email,
          ...userFields,
          updatedAt: new Date(),
        })
        .where(eq(usersTable.email, email))
        .returning();
      return updated ?? null;
    }

    console.log(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=insert`
    );
    try {
      const [inserted] = await db
        .insert(usersTable)
        .values({
          clerkId: clerkUser.id,
          email,
          ...userFields,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();
      return inserted ?? null;
    } catch (insertErr) {
      if (isUniqueViolation(insertErr)) {
        console.log(
          `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=insert-conflict-reselect`
        );
        const existing = await db
          .select()
          .from(usersTable)
          .where(or(eq(usersTable.clerkId, clerkUser.id), eq(usersTable.email, email)))
          .limit(1);
        return existing[0] ?? null;
      }
      throw insertErr;
    }
  } catch (error) {
    console.error(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=error`,
      error
    );

    console.log(
      `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=final-fallback-select`
    );
    try {
      const fallback = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.clerkId, clerkUser.id))
        .limit(1);
      return fallback[0] ?? null;
    } catch (fallbackErr) {
      console.error(
        `[sync-user] clerkId=${clerkIdShort}... email=${emailShort}... step=final-fallback-failed`,
        fallbackErr
      );
      return null;
    }
  }
}
