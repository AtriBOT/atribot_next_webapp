import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, projectPurchases } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth, currentUser } from "@clerk/nextjs/server";
import { usersTable } from "@/db/schema";
import { getRazorpayConfig } from "@/lib/razorpay-config";
import { syncClerkUserToDatabase } from "@/lib/sync-user";

export async function POST(request: Request) {
  try {
    const cfg = getRazorpayConfig();
    console.log(`[Razorpay] create-order mode=${cfg.mode} key=${cfg.secretKeyId?.slice(0,8)}...`);

    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userRes = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
    let buyerId: number;
    if (!userRes[0]) {
      const clerkUserFull = await currentUser();
      if (clerkUserFull) {
        const syncedUser = await syncClerkUserToDatabase(clerkUserFull);
        console.log(`[razorpay create-order] User not found, syncing clerkId=${clerkId?.slice(0,12)}... result=${syncedUser ? "ok id="+syncedUser.id : "failed"}`);
        if (syncedUser) {
          buyerId = syncedUser.id;
        } else {
          return NextResponse.json({ error: "User sync failed. Please refresh the page and try again." }, { status: 401 });
        }
      } else {
        return NextResponse.json({ error: "User not found in database and Clerk session unavailable. Please sign in again." }, { status: 404 });
      }
    } else {
      buyerId = userRes[0].id;
    }

    const body = await request.json();
    const { projectId } = body;
    if (!projectId) {
      return NextResponse.json({ error: "projectId is required" }, { status: 400 });
    }

    const project = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!project[0]) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    const p = project[0];
    if (!p.isPaid || !p.price || p.price <= 0) {
      return NextResponse.json({ error: "Project is not for sale" }, { status: 400 });
    }

    const existingPurchase = await db
      .select()
      .from(projectPurchases)
      .where(
        and(
          eq(projectPurchases.projectId, projectId),
          eq(projectPurchases.buyerId, buyerId),
          eq(projectPurchases.status, 'paid')
        )
      )
      .limit(1);
    if (existingPurchase.length > 0) {
      return NextResponse.json({ alreadyPurchased: true, message: "Already purchased" });
    }

    if (!cfg.valid) {
      return NextResponse.json(
        { error: "Razorpay configuration error", razorpayMode: cfg.mode, reason: cfg.reason, configured: false },
        { status: 503 }
      );
    }

    const amountInPaise = Math.round(p.price * 100);

    const orderPayload = {
      amount: amountInPaise,
      currency: "INR",
      receipt: `receipt_${projectId}_${buyerId}_${Date.now()}`,
    };

    let response;
    try {
      response = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Basic ${Buffer.from(`${cfg.secretKeyId}:${cfg.secretKeySecret}`).toString("base64")}`,
        },
        body: JSON.stringify(orderPayload),
      });
    } catch (err: any) {
      return NextResponse.json(
        { error: "Razorpay order creation failed", razorpayMode: cfg.mode, details: err.message || String(err) },
        { status: 502 }
      );
    }

    if (!response.ok) {
      let details: any;
      try {
        details = await response.json();
      } catch {
        details = await response.text();
      }
      return NextResponse.json(
        { error: "Razorpay order creation failed", razorpayMode: cfg.mode, details },
        { status: 502 }
      );
    }

    const razorpayOrder = await response.json();
    const generatedOrderId = razorpayOrder.id;

    await db.insert(projectPurchases).values({
      projectId: p.id,
      buyerId,
      razorpayOrderId: generatedOrderId,
      amount: p.price,
      status: "pending",
    });

    return NextResponse.json({
      orderId: generatedOrderId,
      amount: amountInPaise,
      currency: "INR",
      keyId: cfg.publicKeyId,
      razorpayMode: cfg.mode,
      publicKeyId: cfg.publicKeyId,
      project: {
        id: p.id,
        title: p.title,
        slug: p.slug,
        price: p.price,
      },
      razorpay: razorpayOrder,
    });
  } catch (error: any) {
    console.error("POST /api/razorpay/create-order error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
