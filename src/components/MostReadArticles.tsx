'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Define the type for the article data we'll display
type ArticlePreview = {
  id: string;
  title: string;
  viewCount: number | null;
};

export default function MostReadArticles() {
  const [mostReadArticles, setMostReadArticles] = useState<ArticlePreview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMostReadArticles = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/articles/most-read');
        if (!response.ok) {
          throw new Error('Failed to fetch most read articles');
        }
        const data = await response.json();
        setMostReadArticles(data);
      } catch (error) {
        console.error('Error fetching most read articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMostReadArticles();
  }, []);

  // Don't show the component if there are no articles
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-3 bg-gray-100 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (mostReadArticles.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}>
        الأكثر قراءة
      </h2>
      <ul className="space-y-3">
        {mostReadArticles.map((article, index) => (
          <li key={article.id} className="border-b border-gray-100 pb-2 last:border-0 last:pb-0">
            <Link 
              href={`/blog/${article.id}`}
              className="flex items-start group hover:text-green-600 transition-colors"
            >
              <span className="text-gray-400 text-sm w-6 flex-shrink-0">{index + 1}.</span>
              <span className="line-clamp-2">{article.title}</span>
            </Link>
            <div className="text-xs text-gray-400 mt-1 pr-6">
              {article.viewCount?.toLocaleString('ar-EG')} مشاهدة
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
