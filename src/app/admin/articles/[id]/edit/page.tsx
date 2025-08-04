import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import ArticleForm from '../../ArticleForm';
import { updateArticle } from '../../actions';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'تعديل المقال',
};

async function getArticleById(id: string) {
  try {
    const article = await db.query.articles.findFirst({
      where: eq(articles.id, id),
    });
    return article;
  } catch (error) {
    console.error('Failed to fetch article:', error);
    return null;
  }
}

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  const article = await getArticleById(params.id);

  if (!article) {
    return (
      <div className="text-center p-8">
        <h1 className="text-2xl font-bold mb-4">المقال غير موجود</h1>
        <Link href="/admin/articles" className="text-green-600 hover:underline">
          العودة إلى قائمة المقالات
        </Link>
      </div>
    );
  }

  const updateArticleWithId = updateArticle.bind(null, article.id);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <Link href="/admin/articles" className="text-gray-500 hover:text-gray-700">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800 mr-2">تعديل المقال</h1>
      </div>
      <ArticleForm
        action={updateArticleWithId}
        initialData={article}
        buttonText="تحديث المقال"
      />
    </div>
  );
}
