export type RazorpayMode = "test" | "live";

export interface RazorpayConfig {
  mode: RazorpayMode;
  publicKeyId: string;
  secretKeyId: string;
  secretKeySecret: string;
}

export function getRazorpayConfig(): RazorpayConfig & { valid: boolean; reason?: string } {
  const env = process.env;
  const testPublicKey = env.NEXT_PUBLIC_RAZORPAY_TEST_KEY_ID ?? env.RAZORPAY_TEST_KEY_ID;
  const testSecretId = env.RAZORPAY_TEST_KEY_ID;
  const testSecret = env.RAZORPAY_TEST_KEY_SECRET;

  const livePublicKey = env.NEXT_PUBLIC_RAZORPAY_LIVE_KEY_ID ?? env.RAZORPAY_LIVE_KEY_ID;
  const liveSecretId = env.RAZORPAY_LIVE_KEY_ID;
  const liveSecret = env.RAZORPAY_LIVE_KEY_SECRET;

  const explicitMode = env.RAZORPAY_MODE as RazorpayMode | undefined;
  if (explicitMode && explicitMode !== "test" && explicitMode !== "live") {
    return { mode: "test", publicKeyId: "", secretKeyId: "", secretKeySecret: "", valid: false, reason: `Invalid RAZORPAY_MODE: ${explicitMode}. Must be "test" or "live".` };
  }

  const testPair = testPublicKey && testSecretId && testSecret;
  const livePair = livePublicKey && liveSecretId && liveSecret;

  let mode: RazorpayMode;
  if (explicitMode === "live") mode = "live";
  else if (explicitMode === "test") mode = "test";
  else if (livePair) mode = "live";
  else if (testPair) mode = "test";
  else mode = "test";

  let publicKeyId = "";
  let secretKeyId = "";
  let secretKeySecret = "";

  if (mode === "live" && livePair) {
    publicKeyId = livePublicKey!;
    secretKeyId = liveSecretId!;
    secretKeySecret = liveSecret!;
  } else if (mode === "test" && testPair) {
    publicKeyId = testPublicKey!;
    secretKeyId = testSecretId!;
    secretKeySecret = testSecret!;
  } else {
    const legacyPublicKey = env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const legacySecretId = env.RAZORPAY_KEY_ID;
    const legacySecret = env.RAZORPAY_KEY_SECRET;
    if (!legacyPublicKey || !legacySecretId || !legacySecret) {
      return { mode, publicKeyId: "", secretKeyId: "", secretKeySecret: "", valid: false, reason: "Razorpay keys not configured." };
    }
    publicKeyId = legacyPublicKey;
    secretKeyId = legacySecretId;
    secretKeySecret = legacySecret;
    mode = legacyPublicKey.startsWith("rzp_live_") ? "live" : "test";
  }

  if (mode === "live" && (!publicKeyId.startsWith("rzp_live_") || !secretKeyId.startsWith("rzp_live_"))) {
    return { mode, publicKeyId, secretKeyId, secretKeySecret, valid: false, reason: "RAZORPAY_MODE=live but keys do NOT have the rzp_live_ prefix." };
  }
  if (mode === "test" && (!publicKeyId.startsWith("rzp_test_") || !secretKeyId.startsWith("rzp_test_"))) {
    return { mode, publicKeyId, secretKeyId, secretKeySecret, valid: false, reason: "RAZORPAY_MODE=test but keys do NOT have the rzp_test_ prefix." };
  }

  return { mode, publicKeyId, secretKeyId, secretKeySecret, valid: true };
}
