"use server";

import { db } from "@/db";
import { authorProfiles, tutorials, projects, components, categories } from "@/db/schema";
import { eq, and, desc, sql, or } from "drizzle-orm";

function normalizeSlug(value: string | null | undefined): string {
  if (!value) return "";
  try {
    value = decodeURIComponent(value);
  } catch {
    // keep as-is if decoding fails
  }
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function getPublicAuthors(limit?: number) {
  try {
    const baseQuery = db
      .select({
        author: authorProfiles,
        tutorialCount: sql<number>`count(distinct ${tutorials.id})`.as("tutorial_count"),
        projectCount: sql<number>`count(distinct ${projects.id})`.as("project_count"),
        componentCount: sql<number>`count(distinct ${components.id})`.as("component_count"),
      })
      .from(authorProfiles)
      .leftJoin(tutorials, and(eq(tutorials.authorId, authorProfiles.userId), eq(tutorials.published, true)))
      .leftJoin(projects, and(eq(projects.authorId, authorProfiles.userId), eq(projects.published, true)))
      .leftJoin(components, and(eq(components.authorId, authorProfiles.userId), eq(components.published, true)))
      .where(eq(authorProfiles.isPublic, true))
      .groupBy(authorProfiles.id)
      .orderBy(desc(authorProfiles.createdAt));

    const data = limit !== undefined
      ? await baseQuery.limit(limit)
      : await baseQuery;

    const authors = data.map((d: {
      author: typeof authorProfiles.$inferSelect;
      tutorialCount: number | string;
      projectCount: number | string;
      componentCount: number | string;
    }) => ({
      ...d.author,
      tutorialCount: Number(d.tutorialCount) || 0,
      projectCount: Number(d.projectCount) || 0,
      componentCount: Number(d.componentCount) || 0,
      totalContent: (Number(d.tutorialCount) || 0) + (Number(d.projectCount) || 0) + (Number(d.componentCount) || 0),
    }));

    return { success: true, data: authors };
  } catch (error) {
    console.error("Error fetching authors:", error);
    return { success: false, error: "Failed to fetch authors", data: [] };
  }
}

export async function getPublicAuthorBySlug(slug: string) {
  try {
    const normalized = normalizeSlug(slug);

    const allProfiles = await db
      .select()
      .from(authorProfiles)
      .where(eq(authorProfiles.isPublic, true));

    const findMatch = () => {
      const exact = allProfiles.find((p) => p.slug === slug);
      if (exact) return exact;

      const normalizedExact = allProfiles.find((p) => normalizeSlug(p.slug) === normalized);
      if (normalizedExact) return normalizedExact;

      const looseDisplayName = allProfiles.find((p) => normalizeSlug(p.displayName) === normalized);
      if (looseDisplayName) return looseDisplayName;

      if (normalized) {
        const partialSlug = allProfiles.find(
          (p) => normalizeSlug(p.slug).includes(normalized) || normalized.includes(normalizeSlug(p.slug))
        );
        if (partialSlug) return partialSlug;

        const partialName = allProfiles.find(
          (p) => normalizeSlug(p.displayName).includes(normalized) || normalized.includes(normalizeSlug(p.displayName))
        );
        if (partialName) return partialName;
      }

      return null;
    };

    const match = findMatch();
    if (!match) return { success: false, error: "Author not found" };
    return { success: true, data: match };
  } catch (error) {
    console.error("Error fetching author:", error);
    return { success: false, error: "Failed to fetch author" };
  }
}

export async function getAuthorContent(authorId: number) {
  try {
    const [tutorialsData, projectsData, componentsData] = await Promise.all([
      db
        .select({
          tutorial: tutorials,
          category: categories,
        })
        .from(tutorials)
        .leftJoin(categories, eq(tutorials.categoryId, categories.id))
        .where(and(eq(tutorials.authorId, authorId), eq(tutorials.published, true)))
        .orderBy(tutorials.createdAt),
      db
        .select({
          project: projects,
          category: categories,
        })
        .from(projects)
        .leftJoin(categories, eq(projects.categoryId, categories.id))
        .where(and(eq(projects.authorId, authorId), eq(projects.published, true)))
        .orderBy(projects.createdAt),
      db
        .select({
          component: components,
          category: categories,
        })
        .from(components)
        .leftJoin(categories, eq(components.categoryId, categories.id))
        .where(and(eq(components.authorId, authorId), eq(components.published, true)))
        .orderBy(components.createdAt),
    ]);

    return {
      success: true,
      data: {
        tutorials: tutorialsData.map(d => ({ ...d.tutorial, categoryName: d.category?.name, categorySlug: d.category?.slug })),
        projects: projectsData.map(d => ({ ...d.project, categoryName: d.category?.name, categorySlug: d.category?.slug })),
        components: componentsData.map(d => ({ ...d.component, categoryName: d.category?.name, categorySlug: d.category?.slug })),
      }
    };
  } catch (error) {
    console.error("Error fetching author content:", error);
    return { success: false, error: "Failed to fetch author content" };
  }
}
