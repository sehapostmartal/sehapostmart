import Link from 'next/link';
import { Handshake } from 'lucide-react';

export default function BlogCTA() {
  return (
    <div className="bg-green-50 border-t-4 border-green-500 rounded-b-lg p-8 my-12 text-center shadow-lg">
      <Handshake className="h-12 w-12 text-green-600 mx-auto mb-4" />
      <h3 className="text-2xl font-bold text-gray-800 mb-3">هل وجدت هذا المقال مفيداً؟</h3>
      <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
        احصل على مساعدة شخصية مجانية لمعرفة أفضل المنتجات لحالتك والتسجيل للحصول على خصم دائم.
      </p>
      <Link 
        href="/help-center"
        className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors shadow-md"
      >
        اذهب إلى مركز المساعدة والشراء
      </Link>
    </div>
  );
}
