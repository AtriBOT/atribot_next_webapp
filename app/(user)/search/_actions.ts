"use server";

import { db } from "@/db";
import { simulations, categories } from "@/db/schema";
import { ilike, or, eq, and } from "drizzle-orm";

export async function searchAll(query: string) {
  if (!query) return { success: true, data: { simulations: [] } };

  const searchPattern = `%${query}%`;

  try {
    const simulationsResults = await db
      .select({
        id: simulations.id,
        name: simulations.name,
        slug: simulations.slug,
        description: simulations.description,
        thumbnail: simulations.thumbnail,
        categoryName: categories.name,
        categorySlug: categories.slug,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .where(
        and(
          eq(simulations.published, true),
          or(
            ilike(simulations.name, searchPattern),
            ilike(simulations.description, searchPattern)
          )
        )
      )
      .limit(30);

    return {
      success: true,
      data: {
        simulations: simulationsResults,
      },
    };
  } catch (error) {
    console.error("Search error:", error);
    return { success: false, error: "Failed to perform search" };
  }
}

export async function getSuggestions(query: string) {
  if (!query || query.length < 2) return { success: true, data: [] };

  const searchPattern = `%${query}%`;

  try {
    const simulationsResults = await db
      .select({
        title: simulations.name,
        slug: simulations.slug,
        categorySlug: categories.slug,
      })
      .from(simulations)
      .leftJoin(categories, eq(simulations.categoryId, categories.id))
      .where(
        and(
          eq(simulations.published, true),
          ilike(simulations.name, searchPattern)
        )
      )
      .limit(6);

    const results = simulationsResults.map((r) => ({
      ...r,
      type: "simulation" as const,
    }));

    return { success: true, data: results };
  } catch (error) {
    console.error("Suggestions error:", error);
    return { success: false, error: "Failed to fetch suggestions" };
  }
}
