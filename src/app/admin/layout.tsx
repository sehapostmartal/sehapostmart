import Link from 'next/link';
import { Power, ShoppingBag, FileText } from 'lucide-react';
import { logout } from './actions';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | صحة بوست مارت',
    default: 'لوحة التحكم | صحة بوست مارت',
  },
  description: 'لوحة تحكم متجر صحة بوست مارت',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col shadow-lg">
        <div className="p-5 border-b border-slate-800">
          <Link href="/admin" className="text-2xl font-bold text-white">
            صحة بوست مارت
          </Link>
          <span className="block text-sm text-slate-400">لوحة التحكم</span>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <Link
            href="/admin/products"
            className="flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-slate-800 transition-colors"
          >
            <ShoppingBag size={20} />
            <span>المنتجات</span>
          </Link>
          <Link
            href="/admin/articles"
            className="flex items-center gap-3 px-4 py-2.5 rounded-md hover:bg-slate-800 transition-colors"
          >
            <FileText size={20} />
            <span>المقالات</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <form action={logout}>
            <button
              type="submit"
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-md text-red-400 hover:bg-red-500 hover:text-white transition-colors"
            >
              <Power size={20} />
              <span>تسجيل الخروج</span>
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
