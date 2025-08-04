import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';
import ArticleActions from './ArticleActions';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'إدارة المقالات',
};

// Fetch all articles, regardless of status, for the admin panel
async function getAllArticles() {
  try {
    return await db.select().from(articles);
  } catch (error) {
    console.error('Failed to fetch articles for admin panel:', error);
    return [];
  }
}

export default async function AdminArticlesPage() {
  const allArticles = await getAllArticles();

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">إدارة المقالات</h1>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
        >
          <PlusCircle size={20} />
          <span>إضافة مقال جديد</span>
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">العنوان</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الفئة</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">الحالة</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">الإجراءات</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {allArticles.map((article) => (
              <tr key={article.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{article.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{article.category}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${article.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {article.status === 'active' ? 'نشط' : 'مؤرشف'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <ArticleActions article={{ id: article.id, status: article.status as 'active' | 'archived' }} />
                </td>
              </tr>
            ))}
            {allArticles.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">لم يتم العثور على مقالات.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
