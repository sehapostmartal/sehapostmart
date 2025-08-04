"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/products', label: 'المنتجات' },
  { href: '/blog', label: 'المدونة' },
  { href: '/ai-consultation', label: 'استشارة الخبير الرقمي' },
  { href: '/help-center', label: 'المساعدة والشراء' },
];

// Cart Item Count Component
function CartItemCount() {
  const { items } = useCart();
  const itemCount = items.length;

  if (itemCount === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
      {itemCount}
    </span>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        <Link href="/" className="text-2xl font-bold text-green-600 hover:text-green-800 transition-colors">
          صحة بوست مارت
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/cart" className="relative p-2 text-gray-600 hover:text-green-600">
            <ShoppingCart className="h-6 w-6" />
            <CartItemCount />
          </Link>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-lg transition-colors font-medium ${isActive ? 'text-green-600' : 'text-gray-600 hover:text-green-600'}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button onClick={() => setIsMenuOpen(true)} className="text-gray-600 hover:text-green-600">
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 md:hidden ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-4/5 max-w-sm bg-white shadow-xl transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-6 border-b">
            <h2 className="text-xl font-bold text-green-600">القائمة</h2>
            <button onClick={() => setIsMenuOpen(false)} className="text-gray-500 hover:text-green-600">
              <X size={24} />
            </button>
          </div>
          <div className="p-4 border-b">
            <Link 
              href="/cart" 
              className="flex items-center justify-between text-lg font-medium text-gray-700 hover:text-green-600"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>عربة التسوق</span>
              <div className="relative">
                <ShoppingCart className="h-6 w-6" />
                <CartItemCount />
              </div>
            </Link>
          </div>
          <nav className="flex flex-col p-6 space-y-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-xl text-right transition-colors font-medium ${isActive ? 'text-green-600' : 'text-gray-700 hover:text-green-600'}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
