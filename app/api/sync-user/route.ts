import { currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { syncClerkUserToDatabase } from "@/lib/sync-user";

export async function POST() {
  try {
    const user = await currentUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await syncClerkUserToDatabase(user);

    if (!result) {
      return NextResponse.json({ error: "Failed to sync user" }, { status: 500 });
    }

    return NextResponse.json({ success: true, user: result });
  } catch (error) {
    console.error("Error in sync-user route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
