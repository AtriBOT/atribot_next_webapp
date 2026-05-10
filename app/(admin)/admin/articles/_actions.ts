"use server";

import { revalidatePath } from "next/cache";

export async function getArticles() {
  try {
    return { success: true, data: [] };
  } catch (error) {
    console.error("Error fetching articles:", error);
    return { success: false, error: "Failed to fetch articles" };
  }
}

export async function getArticleById(id: number) {
  try {
    return { success: false, error: "Article not found" };
  } catch (error) {
    console.error("Error fetching article:", error);
    return { success: false, error: "Failed to fetch article" };
  }
}

export async function createArticle(data: {
  title: string;
  slug: string;
  description?: string;
  content: string;
  category: string;
  tags?: string;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  published: boolean;
}) {
  try {
    revalidatePath("/admin/articles");
    revalidatePath("/articles");
    return { success: true, data: null };
  } catch (error) {
    console.error("Error creating article:", error);
    return { success: false, error: "Failed to create article" };
  }
}

export async function updateArticle(id: number, data: {
  title?: string;
  slug?: string;
  description?: string;
  content?: string;
  category?: string;
  tags?: string;
  featuredImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  published?: boolean;
}) {
  try {
    revalidatePath("/admin/articles");
    revalidatePath("/admin/articles/[id]");
    revalidatePath("/articles");
    return { success: true, data: null };
  } catch (error) {
    console.error("Error updating article:", error);
    return { success: false, error: "Failed to update article" };
  }
}

export async function deleteArticle(id: number) {
  try {
    revalidatePath("/admin/articles");
    revalidatePath("/articles");
    return { success: true };
  } catch (error) {
    console.error("Error deleting article:", error);
    return { success: false, error: "Failed to delete article" };
  }
}

export async function toggleArticlePublishStatus(id: number, published: boolean) {
  try {
    revalidatePath("/admin/articles");
    revalidatePath("/articles");
    return { success: true, data: null };
  } catch (error) {
    console.error("Error toggling article status:", error);
    return { success: false, error: "Failed to update article status" };
  }
}
