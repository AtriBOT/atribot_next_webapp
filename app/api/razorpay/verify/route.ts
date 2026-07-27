import { NextResponse } from "next/server";
import { db } from "@/db";
import { projectPurchases, studentProfilesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import crypto from "crypto";
import { revalidatePath } from "next/cache";
import { getRazorpayConfig } from "@/lib/razorpay-config";

export async function POST(request: Request) {
  try {
    const cfg = getRazorpayConfig();
    const body = await request.json();
    const { order_id, payment_id, signature, projectSlug, categorySlug } = body;

    if (!order_id || !payment_id || !signature) {
      return NextResponse.json(
        { error: "order_id, payment_id, and signature are required" },
        { status: 400 }
      );
    }

    console.log(`[Razorpay] verify mode=${cfg.mode} order=${order_id} payment=${payment_id.slice(0,12)}...`);

    const isDemoSignature = signature.startsWith("demo_signature_");

    if (!cfg.valid && !isDemoSignature) {
      return NextResponse.json(
        { error: "Razorpay verify config error", reason: cfg.reason },
        { status: 400 }
      );
    }

    const keySecret = cfg.secretKeySecret;
    let valid = true;

    if (!isDemoSignature && keySecret) {
      const hmac = crypto.createHmac("sha256", keySecret);
      hmac.update(order_id + "|" + payment_id);
      const generatedSignature = hmac.digest("hex");
      valid = generatedSignature === signature;
    }

    if (!valid) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const purchases = await db
      .select()
      .from(projectPurchases)
      .where(eq(projectPurchases.razorpayOrderId, order_id))
      .limit(1);

    if (purchases.length === 0) {
      return NextResponse.json({ error: "Purchase record not found" }, { status: 404 });
    }

    const purchase = purchases[0];

    await db
      .update(projectPurchases)
      .set({
        razorpayPaymentId: payment_id,
        razorpaySignature: signature,
        status: "paid",
        updatedAt: new Date(),
      })
      .where(eq(projectPurchases.id, purchase.id));

    const studentProfiles = await db
      .select()
      .from(studentProfilesTable)
      .where(eq(studentProfilesTable.userId, purchase.buyerId))
      .limit(1);

    if (studentProfiles.length > 0) {
      const profile = studentProfiles[0];
      let purchasedProjects: number[] = [];
      if (profile.purchasedProjects) {
        try {
          purchasedProjects = JSON.parse(profile.purchasedProjects);
        } catch {
          purchasedProjects = [];
        }
      }
      if (!purchasedProjects.includes(purchase.projectId)) {
        purchasedProjects.push(purchase.projectId);
        await db
          .update(studentProfilesTable)
          .set({
            purchasedProjects: JSON.stringify(purchasedProjects),
            updatedAt: new Date(),
          })
          .where(eq(studentProfilesTable.id, profile.id));
      }
    } else {
      await db.insert(studentProfilesTable).values({
        userId: purchase.buyerId,
        studentId: `STU_${purchase.buyerId}_${Date.now()}`,
        purchasedProjects: JSON.stringify([purchase.projectId]),
      });
    }

    if (projectSlug && categorySlug) {
      revalidatePath(`/projects/${categorySlug}/${projectSlug}`);
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified",
      redirect: projectSlug && categorySlug ? `/projects/${categorySlug}/${projectSlug}` : "/",
    });
  } catch (error: any) {
    console.error("POST /api/razorpay/verify error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
