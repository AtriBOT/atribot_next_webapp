"use server";

import { db } from "@/db";
import { simulationFilesTable } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// Base path where uploaded simulation files are served from.
const SIMULATION_FILES_BASE = "/simulations/files";

// Sanitize a folder path: split on "/", drop empty / "." / ".." segments.
function normalizeFolder(folder?: string | null): string {
  return (folder ?? "")
    .split("/")
    .map((part) => part.trim())
    .filter((part) => part && part !== "." && part !== "..")
    .join("/");
}

// Keep only the file name, force an .html extension, strip unsafe characters.
function normalizeFilename(filename: string): string {
  const base = filename.split(/[\\/]/).pop() ?? "";
  const cleaned = base
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^[-.]+/, "");
  if (!cleaned) return "";
  return /\.html?$/i.test(cleaned) ? cleaned : `${cleaned}.html`;
}

function buildUrl(folder: string, filename: string): string {
  return folder
    ? `${SIMULATION_FILES_BASE}/${folder}/${filename}`
    : `${SIMULATION_FILES_BASE}/${filename}`;
}

export async function getSimulationFiles() {
  try {
    const data = await db
      .select({
        id: simulationFilesTable.id,
        folder: simulationFilesTable.folder,
        filename: simulationFilesTable.filename,
        updatedAt: simulationFilesTable.updatedAt,
      })
      .from(simulationFilesTable)
      .orderBy(asc(simulationFilesTable.folder), asc(simulationFilesTable.filename));
    return { success: true as const, data };
  } catch (error) {
    console.error("Error fetching simulation files:", error);
    return { success: false as const, error: "Failed to load simulation files" };
  }
}

export async function saveSimulationFile(data: {
  folder?: string | null;
  filename: string;
  content: string;
}) {
  try {
    const folder = normalizeFolder(data.folder);
    const filename = normalizeFilename(data.filename ?? "");

    if (!filename) {
      return { success: false as const, error: "A valid file name is required." };
    }
    if (!data.content || !data.content.trim()) {
      return { success: false as const, error: "The uploaded file is empty." };
    }

    const [row] = await db
      .insert(simulationFilesTable)
      .values({ folder, filename, content: data.content })
      .onConflictDoUpdate({
        target: [simulationFilesTable.folder, simulationFilesTable.filename],
        set: { content: data.content, updatedAt: new Date() },
      })
      .returning({
        id: simulationFilesTable.id,
        folder: simulationFilesTable.folder,
        filename: simulationFilesTable.filename,
      });

    revalidatePath("/admin/simulations");
    return { success: true as const, data: { ...row, url: buildUrl(folder, filename) } };
  } catch (error: any) {
    console.error("Error saving simulation file:", error);
    return { success: false as const, error: error?.message || "Failed to save simulation file" };
  }
}

export async function deleteSimulationFile(id: number) {
  try {
    await db.delete(simulationFilesTable).where(eq(simulationFilesTable.id, id));
    revalidatePath("/admin/simulations");
    return { success: true as const };
  } catch (error: any) {
    console.error("Error deleting simulation file:", error);
    return { success: false as const, error: error?.message || "Failed to delete simulation file" };
  }
}
