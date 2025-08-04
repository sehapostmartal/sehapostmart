import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET() {
  try {
    // Fetch featured articles using Drizzle ORM
    const featuredArticles = await db.query.articles.findMany({
      where: (articles, { eq }) => eq(articles.isFeatured, true),
      limit: 3,
      orderBy: (articles, { desc }) => [desc(articles.createdAt)]
    });

    return NextResponse.json(featuredArticles);
  } catch (error) {
    console.error('Error fetching featured articles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch featured articles' },
      { status: 500 }
    );
  }
}

// Cache the response for 10 minutes
// This means the data will be revalidated every 10 minutes
export const revalidate = 600;
