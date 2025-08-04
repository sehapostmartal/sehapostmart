import ProductForm from '../ProductForm';
import { createProduct } from '../actions';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'إضافة منتج جديد',
};

export default function NewProductPage() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <Link href="/admin/products" className="text-gray-500 hover:text-gray-700">
          <ChevronLeft size={24} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800 mr-2">إضافة منتج جديد</h1>
      </div>
      <ProductForm 
        action={createProduct} 
        buttonText="إضافة المنتج"
      />
    </div>
  );
}
