import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import ProductForm from '../../ProductForm';
import { updateProduct } from '../../actions';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'تعديل المنتج',
};

async function getProductById(id: string) {
  try {
    const product = await db.query.products.findFirst({
      where: eq(products.id, id),
    });
    return product;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);

  if (!product) {
    return (
      <div className="text-center p-8">
        <h1 className="text-2xl font-bold mb-4">المنتج غير موجود</h1>
        <Link href="/admin/products" className="text-green-600 hover:underline">
          العودة إلى قائمة المنتجات
        </Link>
      </div>
    );
  }

  // Bind the product ID to the updateProduct server action
  const updateProductWithId = updateProduct.bind(null, product.id);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <Link href="/admin/products" className="text-gray-500 hover:text-gray-700">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800 mr-2">تعديل المنتج</h1>
      </div>
      <ProductForm
        action={updateProductWithId}
        initialData={product}
        buttonText="تحديث المنتج"
      />
    </div>
  );
}
