'use server';

import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { sql, eq } from 'drizzle-orm';

/**
 * Increments the view count for a specific article in a thread-safe manner.
 * Uses SQL's atomic increment operation to prevent race conditions.
 * 
 * @param articleId - The ID of the article to increment views for
 * @returns Object containing success status and updated view count or error message
 */
export async function incrementArticleViewCount(articleId: string) {
  try {
    if (!articleId) {
      throw new Error('Article ID is required');
    }

    // Use Drizzle's SQL template to safely increment the view count
    const result = await db
      .update(articles)
      .set({ 
        viewCount: sql`${articles.viewCount} + 1`
      })
      .where(eq(articles.id, articleId))
      .returning({ updatedViewCount: articles.viewCount });

    if (result.length === 0) {
      throw new Error('Article not found');
    }

    return { 
      success: true, 
      viewCount: result[0].updatedViewCount 
    };
  } catch (error) {
    console.error('Error incrementing article view count:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to increment view count' 
    };
  }
}

/**
 * Gets the current view count for an article
 * 
 * @param articleId - The ID of the article to get the view count for
 * @returns The current view count or null if article not found
 */
export async function getArticleViewCount(articleId: string) {
  try {
    const result = await db
      .select({ viewCount: articles.viewCount })
      .from(articles)
      .where(eq(articles.id, articleId))
      .limit(1);

    return result[0]?.viewCount ?? null;
  } catch (error) {
    console.error('Error getting article view count:', error);
    return null;
  }
}
