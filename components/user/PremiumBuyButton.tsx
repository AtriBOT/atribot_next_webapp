"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Crown, ShoppingCart } from "lucide-react";
import { useAuth, SignInButton } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface PremiumBuyButtonProps {
  projectId: number;
  price: number;
  projectSlug?: string;
  categorySlug?: string;
}

declare global {
  interface Window {
    Razorpay?: any;
  }
}

export default function PremiumBuyButton({
  projectId,
  price,
  projectSlug,
  categorySlug,
}: PremiumBuyButtonProps) {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.Razorpay) {
      setRazorpayLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.head.appendChild(script);

    return () => {
      // Don't remove - other buttons may reuse
    };
  }, []);

  const handleBuy = async () => {
    if (!userId) return;
    setLoading(true);

    try {
      async function tryCreateOrder(): Promise<{ res: Response; data: any }> {
        const res = await fetch("/api/razorpay/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ projectId }),
        });
        const data = await res.json();
        return { res, data };
      }

      let { res: orderRes, data: orderData } = await tryCreateOrder();

      if (!orderRes.ok && orderData.error === "User not found") {
        toast.info("Syncing your account... (1/2)");
        try { await fetch("/api/sync-user", { method: "POST" }); } catch {}
        toast.info("Retrying payment setup... (2/2)");
        const retry = await tryCreateOrder();
        orderRes = retry.res;
        orderData = retry.data;

        if (!orderRes.ok && orderData.error === "User not found") {
          toast.error("Account sync failed, please refresh your page and sign in again.");
          return;
        }
      }

      if (!orderRes.ok) {
        console.error("Create order HTTP:", orderRes.status, orderData);
        throw new Error(orderData.error || "Failed to create order");
      }

      if (orderData.alreadyPurchased) {
        toast.success("Already purchased!");
        if (projectSlug && categorySlug) {
          router.push(`/projects/${categorySlug}/${projectSlug}`);
          router.refresh();
        }
        return;
      }

      const keyId = orderData.publicKeyId || orderData.keyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      if (!razorpayLoaded) {
        toast.error("Razorpay SDK failed to load. Check network connection.");
        return;
      }
      if (!keyId) {
        if (orderData.reason) console.error("Razorpay key missing - order reason:", orderData.reason);
        toast.error("Razorpay key not configured.");
        return;
      }
      if (!orderData.razorpay) {
        const detailMsg = orderData.reason || orderData.details || orderData.error || "Payment service unreachable";
        toast.error(detailMsg);
        const allowDemoFallback =
          orderData.razorpayMode === "test" ||
          ((!orderData.razorpayMode) &&
            process.env.NODE_ENV !== "production" &&
            !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID);
        if (!allowDemoFallback) {
          return;
        }
        if (orderData.razorpayMode === "live") {
          return;
        }
      }

      if (!keyId || !orderData.razorpay) {
        console.warn("[DEMO MODE] Skipping real Razorpay payment. This will NOT charge a card. ONLY USE IN TEST MODE.");
        toast.info("Demo mode: simulating successful payment");
        const verifyRes = await fetch("/api/razorpay/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            order_id: orderData.orderId,
            payment_id: "pay_demo_" + Date.now(),
            signature: "demo_signature_" + Date.now(),
            projectSlug,
            categorySlug,
          }),
        });

        const verifyData = await verifyRes.json();
        if (verifyData.success) {
          toast.success("Purchase successful! Project unlocked.");
          if (verifyData.redirect) {
            router.push(verifyData.redirect);
            router.refresh();
          }
        } else {
          toast.error(verifyData.error || "Purchase failed");
        }
        return;
      }

      const options = {
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "AtriBOT",
        description: orderData.project?.title || "Premium Project",
        order_id: orderData.orderId,
        handler: async (response: any) => {
          try {
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                order_id: response.razorpay_order_id,
                payment_id: response.razorpay_payment_id,
                signature: response.razorpay_signature,
                projectSlug,
                categorySlug,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              toast.success("Payment successful! Project unlocked.");
              if (verifyData.redirect) {
                router.push(verifyData.redirect);
                router.refresh();
              }
            } else {
              toast.error(verifyData.error || "Payment verification failed");
            }
          } catch (err: any) {
            console.error("Verify error:", err);
            toast.error("Payment verification failed");
          }
        },
        prefill: {},
        notes: {
          projectId,
          userId: userId || "unknown",
        },
        theme: {
          color: "#6366f1",
        },
      };

      if (!options.key.startsWith("rzp_live_") && !options.key.startsWith("rzp_test_")) {
        const keyPreview =
          process.env.NODE_ENV === "production"
            ? options.key.slice(0, 8) + "..."
            : options.key;
        console.warn("Razorpay key format suspicious:", keyPreview);
        toast.warn(`Razorpay key format looks incorrect: ${keyPreview}`);
      }

      try {
        const rzp = new window.Razorpay(options);
        rzp.open();
      } catch (err: any) {
        console.error("Razorpay launch error:", err);
        toast.error("Failed to launch Razorpay checkout: " + err.message);
      }
    } catch (err: any) {
      console.error("Buy error:", err);
      toast.error(err.message || "Purchase failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <Button disabled className="w-full h-14 rounded-2xl text-base font-extrabold">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        Loading...
      </Button>
    );
  }

  if (!userId) {
    return (
      <SignInButton mode="modal">
        <Button className="w-full h-14 rounded-2xl text-base font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 shadow-lg shadow-purple-200/50 transition-all">
          <Crown className="mr-2 h-5 w-5" />
          Sign in to Buy Now
        </Button>
      </SignInButton>
    );
  }

  return (
    <Button
      onClick={handleBuy}
      disabled={loading}
      className="w-full h-14 rounded-2xl text-base font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-700 shadow-lg shadow-purple-200/50 transition-all active:scale-[0.98]"
    >
      {loading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <ShoppingCart className="mr-2 h-5 w-5" />
      )}
      Buy Now • ₹{price.toLocaleString()}
    </Button>
  );
}
