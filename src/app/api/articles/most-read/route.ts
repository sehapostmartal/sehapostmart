import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { desc, and, gte, eq } from 'drizzle-orm';

export async function GET() {
  try {
    // Fetch the top 5 most read active articles
    const mostReadArticles = await db
      .select({
        id: articles.id,
        title: articles.title,
        viewCount: articles.viewCount,
      })
      .from(articles)
      .where(
        and(
          eq(articles.status, 'active'),
          gte(articles.viewCount, 1) // Only show articles that have been viewed at least once
        )
      )
      .orderBy(desc(articles.viewCount))
      .limit(5);

    return NextResponse.json(mostReadArticles);
  } catch (error) {
    console.error('Error fetching most read articles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch most read articles' },
      { status: 500 }
    );
  }
}

// Set the revalidation time to 10 minutes
// This means the data will be cached for 10 minutes before revalidating
export const revalidate = 600;
