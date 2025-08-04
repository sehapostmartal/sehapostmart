'use client';

import { useEffect, useState } from 'react';
import ArticleCard from './ArticleCard';

type Article = {
  id: string;
  title: string;
  content: string | null;
  category: string;
  imageUrl?: string | null;
  createdAt: string | null;
  status: string;
  isFeatured: boolean;
  viewCount: number;
};

export default function FeaturedArticles() {
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedArticles = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/articles/featured');
        if (!response.ok) {
          throw new Error('Failed to fetch featured articles');
        }
        const data = await response.json();
        setFeaturedArticles(data);
      } catch (error) {
        console.error('Error fetching featured articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedArticles();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <section className="py-12 px-4 md:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="h-10 bg-gray-200 rounded w-1/4 mx-auto mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                <div className="h-48 bg-gray-200 rounded mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-100 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-100 rounded w-5/6"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Don't show anything if no featured articles
  if (featuredArticles.length === 0) {
    return null;
  }

  return (
    <section className="py-12 px-4 md:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center" style={{ fontFamily: 'Tajawal, sans-serif' }}>
          مقالات مميزة
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <ArticleCard 
              key={article.id} 
              article={{
                ...article,
                createdAt: article.createdAt ? new Date(article.createdAt) : null
              }} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
