"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ArticleCard from '@/components/ArticleCard';
import { Search } from 'lucide-react';
import dynamic from 'next/dynamic';

// Dynamically import components to ensure they're only loaded on the client side
const FeaturedArticles = dynamic(() => import('@/components/FeaturedArticles'), { ssr: false });
const MostReadArticles = dynamic(() => import('@/components/MostReadArticles'), { ssr: false });

// Define the Article type for the client component
type Article = {
  id: string;
  title: string;
  category: string;
  content: string | null;
  imageUrl?: string | null;
  createdAt: Date | null;
  status: string;
  isFeatured: boolean;
  viewCount: number;
};

export default function BlogPage() {
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch articles on component mount
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/articles');
        if (!res.ok) {
          throw new Error('Failed to fetch articles');
        }
        const data = await res.json();
        // Convert date strings back to Date objects
        const articlesWithDates: Article[] = data.map((article: any) => ({
          ...article,
          createdAt: article.createdAt ? new Date(article.createdAt) : null,
        }));
        setAllArticles(articlesWithDates); // API should return articles sorted by date
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Filter articles based on search term
  const filteredArticles = allArticles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredArticle = filteredArticles.length > 0 ? filteredArticles[0] : null;
  const otherArticles = filteredArticles.length > 1 ? filteredArticles.slice(1) : [];

  return (
    <main className="bg-slate-50">
      {/* Page Header */}
      <section className="bg-white pt-16 pb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">مدونة صحة بوست مارت</h1>
          <p className="text-lg text-gray-500 mt-4 max-w-2xl mx-auto">بوابتك للمعرفة الصحية الموثوقة. مقالات، نصائح، وأبحاث لتمكين رحلتك نحو العافية.</p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="bg-slate-50 py-8">
        <div className="container mx-auto px-4">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="ابحث عن موضوع، منتج، أو مشكلة صحية..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 pr-12 text-lg border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow shadow-sm"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
          </div>
        </div>
      </section>
      
      {/* Featured Articles Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <FeaturedArticles />
        </div>
      </section>
      
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <p className="text-center text-gray-500 text-lg py-20">جاري تحميل المقالات...</p>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content Column (70% width) */}
            <div className="w-full lg:w-2/3">
              {/* Featured Article Section */}
              {featuredArticle && searchTerm.length === 0 && (
                <section className="mb-16 md:mb-24">
                  <Link href={`/blog/${featuredArticle.id}`} className="block group">
                    <div className="relative bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
                      {featuredArticle.imageUrl && (
                        <Image 
                          src={featuredArticle.imageUrl} 
                          alt={featuredArticle.title} 
                          width={1200} 
                          height={600} 
                          className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-300 transform group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
                        <span className="inline-block bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full mb-4">المقال المميز</span>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight group-hover:text-green-300 transition-colors">{featuredArticle.title}</h2>
                        <p className="text-lg text-gray-200 hidden md:block max-w-3xl line-clamp-2">
                          {featuredArticle.content?.substring(0, 200) || 'لا يوجد معاينة للمحتوى.'}...
                        </p>
                      </div>
                    </div>
                  </Link>
                </section>
              )}

              {/* Articles Grid */}
              <section>
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                  {searchTerm ? `نتائج البحث عن "${searchTerm}"` : 'جميع المقالات'}
                </h2>
                {filteredArticles.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {filteredArticles.map((article) => (
                      <ArticleCard key={article.id} article={article} />
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-gray-500 text-lg py-20">
                    لم نجد أي مقالات تطابق بحثك. حاول استخدام كلمات مختلفة.
                  </p>
                )}
              </section>
            </div>

            {/* Sidebar Column (30% width) */}
            <div className="w-full lg:w-1/3 space-y-8">
              {/* Most Read Articles */}
              <div className="sticky top-4">
                <MostReadArticles />
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
