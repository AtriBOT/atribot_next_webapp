"use server";

import { db } from "@/db";
import { tutorials, projects, components, categories } from "@/db/schema";
import { ilike, or, eq, and } from "drizzle-orm";

export async function searchAll(query: string) {
  if (!query) return { success: true, data: { tutorials: [], projects: [], components: [] } };

  const searchPattern = `%${query}%`;

  try {
    // Search Tutorials
    const tutorialsResults = await db
      .select({
        id: tutorials.id,
        title: tutorials.title,
        slug: tutorials.slug,
        excerpt: tutorials.excerpt,
        featuredImage: tutorials.featuredImage,
        categoryName: categories.name,
        categorySlug: categories.slug,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .where(
        and(
          eq(tutorials.published, true),
          or(
            ilike(tutorials.title, searchPattern),
            ilike(tutorials.excerpt, searchPattern),
            ilike(tutorials.introduction, searchPattern)
          )
        )
      )
      .limit(20);

    // Search Projects
    const projectsResults = await db
      .select({
        id: projects.id,
        title: projects.title,
        slug: projects.slug,
        excerpt: projects.excerpt,
        featuredImage: projects.featuredImage,
        categoryName: categories.name,
        categorySlug: categories.slug,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(
        and(
          eq(projects.published, true),
          or(
            ilike(projects.title, searchPattern),
            ilike(projects.excerpt, searchPattern),
            ilike(projects.introduction, searchPattern)
          )
        )
      )
      .limit(20);

    // Search Components
    const componentsResults = await db
      .select({
        id: components.id,
        title: components.title,
        slug: components.slug,
        excerpt: components.excerpt,
        featuredImage: components.featuredImage,
        categoryName: categories.name,
        categorySlug: categories.slug,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .where(
        and(
          eq(components.published, true),
          or(
            ilike(components.title, searchPattern),
            ilike(components.excerpt, searchPattern),
            ilike(components.introduction, searchPattern)
          )
        )
      )
      .limit(20);

    return {
      success: true,
      data: {
        tutorials: tutorialsResults,
        projects: projectsResults,
        components: componentsResults,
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
    const tutorialsResults = await db
      .select({
        title: tutorials.title,
        slug: tutorials.slug,
        categorySlug: categories.slug,
      })
      .from(tutorials)
      .leftJoin(categories, eq(tutorials.categoryId, categories.id))
      .where(and(eq(tutorials.published, true), ilike(tutorials.title, searchPattern)))
      .limit(3);

    const projectsResults = await db
      .select({
        title: projects.title,
        slug: projects.slug,
        categorySlug: categories.slug,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(and(eq(projects.published, true), ilike(projects.title, searchPattern)))
      .limit(3);

    const componentsResults = await db
      .select({
        title: components.title,
        slug: components.slug,
        categorySlug: categories.slug,
      })
      .from(components)
      .leftJoin(categories, eq(components.categoryId, categories.id))
      .where(and(eq(components.published, true), ilike(components.title, searchPattern)))
      .limit(3);

    const results = [
      ...tutorialsResults.map(r => ({ ...r, type: 'tutorial' })),
      ...projectsResults.map(r => ({ ...r, type: 'project' })),
      ...componentsResults.map(r => ({ ...r, type: 'component' })),
    ];

    return { success: true, data: results };
  } catch (error) {
    console.error("Suggestions error:", error);
    return { success: false, error: "Failed to fetch suggestions" };
  }
}

