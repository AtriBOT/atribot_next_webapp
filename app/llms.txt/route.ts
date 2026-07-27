import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

export async function GET() {
  try {
    // Prefer to serve the canonical file from public/ so it stays one source of truth
    const filePath = path.join(process.cwd(), "public", "llms.txt");
    const contents = fs.readFileSync(filePath, "utf-8");

    return new NextResponse(contents, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "X-Robots-Tag": "index, follow",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    // If the static file is for some reason missing, return a minimal valid llms.txt
    const fallback = `# AtriBOT: Robotics & Electronics Education Platform\n\n> AtriBOT is a robotics and electronics learning platform for students and young makers in India.\n\nSee https://atribot.in/ for the full website and sitemap at https://atribot.in/sitemap.xml\n`;

    return new NextResponse(fallback, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Robots-Tag": "index, follow",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }
}
