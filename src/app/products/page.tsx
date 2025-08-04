"use server";

import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import ProductCard from '@/components/ProductCard';
import { Metadata } from 'next';
import { Search } from 'lucide-react';
import Link from 'next/link';

// Ensure the database connection is established at build time
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'جميع المنتجات',
  description: 'تصفح جميع منتجاتنا المتاحة في صيدلية سيهات بوست مارت',
};

// Define the Product type that matches our database schema
type Product = {
  id: string;
  name: string;
  price: string;
  category: string;
  description: string | null;
  imageUrl: string | null;
  status: string;
  createdAt: Date;
};

export default async function ProductsPage() {
  // Fetch all active products from the database
  const allProducts = await db
    .select()
    .from(products)
    .where(eq(products.status, 'active'))
    .orderBy(products.createdAt);

  // Get unique categories for filtering
  const categories = Array.from(new Set(allProducts.map(p => p.category)));
  
  return (
    <div className="container mx-auto px-4 py-8" dir="rtl">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          جميع منتجاتنا
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          اكتشف تشكيلتنا الواسعة من المنتجات الصحية والعناية الشخصية المختارة بعناية لصحتك
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="relative max-w-xl mx-auto mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              className="w-full pr-12 pl-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-right"
              // Client-side search will be handled by a client component
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-full bg-white text-gray-700 hover:bg-gray-50 transition-colors">
            الكل
          </button>
          {categories.slice(0, 5).map((category) => (
            <button 
              key={category} 
              className="px-4 py-2 rounded-full bg-white text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {allProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">لا توجد منتجات متاحة حاليًا</p>
        </div>
      )}

      {/* Load More Button (pagination can be added later) */}
      {allProducts.length > 0 && (
        <div className="mt-12 text-center">
          <button className="px-8 py-3 text-lg border border-green-600 text-green-700 rounded-lg hover:bg-green-50 transition-colors">
            عرض المزيد
          </button>
        </div>
      )}
    </div>
  );
}
