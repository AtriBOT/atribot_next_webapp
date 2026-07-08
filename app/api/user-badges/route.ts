import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getUserBadges, getAllBadges } from "@/db";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [userBadges, allBadges] = await Promise.all([
      getUserBadges(userId),
      getAllBadges(),
    ]);

    const earnedBadgeIds = new Set(userBadges.map(b => b.badgeId));
    const badgesWithEarnedStatus = allBadges.map(badge => ({
      ...badge,
      earned: earnedBadgeIds.has(badge.id),
      userBadge: userBadges.find(ub => ub.badgeId === badge.id) || null,
    }));

    return NextResponse.json(badgesWithEarnedStatus);
  } catch (error) {
    console.error("Error fetching badges:", error);
    return NextResponse.json({ error: "Failed to fetch badges" }, { status: 500 });
  }
}
