import { NextResponse } from "next/server";
import { db } from "@/db";
import { simulationFilesTable } from "@/db/schema";
import { and, eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

// Serves HTML simulation files stored in the database.
// URL shape: /simulations/files/<folder...>/<filename>.html
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const segments = (path ?? []).map((segment) => decodeURIComponent(segment));

  if (segments.length === 0) {
    return new NextResponse("Not found", { status: 404 });
  }

  const filename = segments[segments.length - 1];
  const folder = segments.slice(0, -1).join("/");

  try {
    const [file] = await db
      .select({ content: simulationFilesTable.content })
      .from(simulationFilesTable)
      .where(
        and(
          eq(simulationFilesTable.folder, folder),
          eq(simulationFilesTable.filename, filename)
        )
      )
      .limit(1);

    if (!file) {
      return new NextResponse("Not found", { status: 404 });
    }

    return new NextResponse(file.content, {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Error serving simulation file:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
