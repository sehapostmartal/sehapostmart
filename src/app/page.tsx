import Link from 'next/link';
import { db } from '@/lib/db';
import { products, articles } from '@/lib/db/schema';
import { desc } from 'drizzle-orm';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProductCard from '@/components/ProductCard';
import ArticleCard from '@/components/ArticleCard';
import CallToActionSection from '@/components/CallToActionSection';
import AnimatedSection from '../components/AnimatedSection';
import { ChevronLeft } from 'lucide-react';

// Define types based on the Drizzle schema
export type Product = typeof products.$inferSelect;
export type Article = typeof articles.$inferSelect;

// Fetch featured products (e.g., limit to 3)
async function getFeaturedProducts(): Promise<Product[]> {
  try {
    return await db.select().from(products).limit(3);
  } catch (error) {
    console.error('Database Error (Products):', error);
    return []; // Return empty array on error
  }
}

// Fetch latest articles (limit to 3)
async function getLatestArticles(): Promise<Article[]> {
  try {
    return await db.select().from(articles).orderBy(desc(articles.createdAt)).limit(3);
  } catch (error) {
    console.error('Database Error (Articles):', error);
    return []; // Return empty array on error
  }
}

export default async function HomePage() {
  const [featuredProducts, latestArticles] = await Promise.all([
    getFeaturedProducts(),
    getLatestArticles(),
  ]);

  return (
    <main className="bg-white" style={{ fontFamily: 'Tajawal, sans-serif' }}>
      <AnimatedSection>
        <HeroSection />
      </AnimatedSection>

      <AnimatedSection>
        <ServicesSection />
      </AnimatedSection>

      {/* Featured Products Section */}
      <AnimatedSection className="bg-white py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">منتجاتنا المميزة</h2>
            <p className="text-lg text-gray-500 leading-relaxed">استكشف مجموعتنا المختارة من المنتجات الطبيعية عالية الجودة المصممة لدعم صحتكم.</p>
          </div>
          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">لا توجد منتجات مميزة حاليًا.</p>
          )}
          <div className="text-center mt-16">
            <Link href="/products" className="inline-flex items-center gap-3 bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              <span>اكتشف جميع المنتجات</span>
              <ChevronLeft size={24} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Latest Articles Section */}
      <AnimatedSection className="bg-slate-50 py-20 md:py-28">
        <div className="container mx-auto px-4">
           <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">من مدونتنا الصحية</h2>
            <p className="text-lg text-gray-500 leading-relaxed">مقالات وأبحاث لتمكين رحلتك نحو العافية، مبنية على معرفة وخبرة موثوقة.</p>
          </div>
          {latestArticles && latestArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestArticles.map((article: Article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">لا توجد مقالات جديدة حاليًا.</p>
          )}
          <div className="text-center mt-16">
            <Link href="/blog" className="inline-flex items-center gap-3 bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
              <span>اقرأ المزيد من المقالات</span>
              <ChevronLeft size={24} />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <CallToActionSection />
      </AnimatedSection>
    </main>
  );
}
