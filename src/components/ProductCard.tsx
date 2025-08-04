import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Re-aligning type with the database schema
export type Product = {
  id: string; // ID is a UUID string
  name: string;
  category: string;
  price: string; // Price is also a string in the schema
  description?: string | null;
  imageUrl?: string | null;
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Link href={`/products/${product.id}`} className="border rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 bg-white flex flex-col h-full">
      {product.imageUrl ? (
        <Image 
          src={product.imageUrl} 
          alt={product.name} 
          width={500}
          height={300}
          className="w-full h-48 object-cover rounded-t-lg mb-4" 
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 rounded-t-lg mb-4 flex items-center justify-center">
          <span className="text-gray-500">لا توجد صورة</span>
        </div>
      )}
      <div className="flex-grow p-4 flex flex-col">
        <h3 className="text-lg font-semibold text-gray-800 truncate" style={{ fontFamily: 'Tajawal, sans-serif' }}>{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}><span className="font-semibold">الفئة:</span> {product.category}</p>
        <p className="text-xl font-bold text-gray-900 mt-auto" style={{ fontFamily: 'Tajawal, sans-serif' }}>{product.price} د.ع</p>
      </div>
    </Link>
  );
};

export default ProductCard;
