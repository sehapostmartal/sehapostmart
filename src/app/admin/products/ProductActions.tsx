'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { MoreVertical, Edit, Archive, CheckCircle } from 'lucide-react';
import { toggleProductStatus } from './actions';

interface ProductActionsProps {
  product: {
    id: string;
    status: 'active' | 'archived';
  };
}

export default function ProductActions({ product }: ProductActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleToggleStatus = () => {
    startTransition(() => {
      toggleProductStatus(product.id, product.status);
      setIsOpen(false);
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 150)} // Delay to allow click on menu items
        className="text-gray-500 hover:text-gray-700 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
      >
        <MoreVertical size={20} />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 ring-1 ring-black ring-opacity-5">
          <div className="py-1">
            <Link
              href={`/admin/products/${product.id}/edit`}
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <Edit size={16} />
              <span>تعديل</span>
            </Link>
            <button
              onClick={handleToggleStatus}
              disabled={isPending}
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50"
            >
              {product.status === 'active' ? (
                <><Archive size={16} /><span>أرشفة</span></>
              ) : (
                <><CheckCircle size={16} /><span>استعادة</span></>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
