import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects, projectPurchases } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { usersTable } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const { userId: clerkId } = await auth();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userRes = await db.select().from(usersTable).where(eq(usersTable.clerkId, clerkId)).limit(1);
    if (!userRes[0]) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const buyerId = userRes[0].id;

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

    // Check if user already purchased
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

    const amountInPaise = Math.round(p.price * 100);
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    
    let razorpayOrder: any = null;
    let generatedOrderId = `order_local_${Date.now()}_${Math.floor(Math.random() * 1000000)}`;

    if (keyId && keySecret) {
      try {
        const orderPayload = {
          amount: amountInPaise,
          currency: "INR",
          receipt: `receipt_${projectId}_${buyerId}_${Date.now()}`,
        };

        const response = await fetch("https://api.razorpay.com/v1/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
          },
          body: JSON.stringify(orderPayload),
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(`Razorpay order creation failed: ${response.status} ${errText}`);
        }

        razorpayOrder = await response.json();
        generatedOrderId = razorpayOrder.id;
      } catch (err: any) {
        console.error("Razorpay create-order error:", err.message || err);
      }
    }

    // Always insert pending purchase record (with local or Razorpay order id)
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
      keyId: keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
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
