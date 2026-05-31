"use server";

import { db } from "@/db";
import { authorProfiles, tutorials, projects, components, categories } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function getPublicAuthorBySlug(slug: string) {
  try {
    const data = await db
      .select()
      .from(authorProfiles)
      .where(and(eq(authorProfiles.slug, slug), eq(authorProfiles.isPublic, true)))
      .limit(1);

    if (data.length === 0) return { success: false, error: "Author not found" };
    return { success: true, data: data[0] };
  } catch (error) {
    console.error("Error fetching public author:", error);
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
