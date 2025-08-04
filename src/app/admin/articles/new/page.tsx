import ArticleForm from '../ArticleForm';
import { createArticle } from '../actions';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'إضافة مقال جديد',
};

export default function NewArticlePage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <Link href="/admin/articles" className="text-gray-500 hover:text-gray-700">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800 mr-2">إضافة مقال جديد</h1>
      </div>
      <ArticleForm 
        action={createArticle} 
        buttonText="إضافة المقال"
      />
    </div>
  );
}
