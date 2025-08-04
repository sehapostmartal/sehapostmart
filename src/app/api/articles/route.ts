import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

// GET all articles
export async function GET() {
  try {
    const allArticles = await db.select().from(articles).where(eq(articles.status, 'active'));
    return NextResponse.json(allArticles, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch articles:', error);
    return NextResponse.json({ message: 'Failed to fetch articles' }, { status: 500 });
  }
}

// POST a new article
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, category, content, imageUrl } = body;

    if (!title || !category) {
      return NextResponse.json({ message: 'Title and category are required' }, { status: 400 });
    }

    const newArticle = await db
      .insert(articles)
      .values({
        title,
        category,
        content,
        imageUrl,
      })
      .returning();

    return NextResponse.json(newArticle[0], { status: 201 });
  } catch (error) {
    console.error('Failed to create article:', error);
    return NextResponse.json({ message: 'Failed to create article' }, { status: 500 });
  }
}
