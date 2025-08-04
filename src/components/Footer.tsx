import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-auto border-t-4 border-green-600">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-right">
          
          {/* About Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-green-500 mb-4">صحة بوست مارت</h3>
            <p className="text-gray-300 leading-relaxed">
              بوابتك الصحية للمعرفة والحلول الطبيعية، نقدم لك استشارات ذكية ومنتجات عالية الجودة لحياة أفضل.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-200 mb-4">روابط سريعة</h3>
            <nav className="space-y-3">
              <Link href="/about" className="block text-gray-300 hover:text-green-400 transition-colors">من نحن</Link>
              <Link href="/products" className="block text-gray-300 hover:text-green-400 transition-colors">المنتجات</Link>
              <Link href="/blog" className="block text-gray-300 hover:text-green-400 transition-colors">المدونة</Link>
              <Link href="/help-center" className="block text-gray-300 hover:text-green-400 transition-colors">المساعدة والشراء</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-200 mb-4">تواصل معنا</h3>
            <div className="space-y-3 text-gray-300">
              <a href="mailto:sehapostmartall@gmail.com" className="flex items-center justify-center md:justify-start hover:text-green-400 transition-colors">
                <Mail className="ml-2 h-5 w-5" />
                <span>sehapostmartall@gmail.com</span>
              </a>
              <a href="https://wa.me/963951902860" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start hover:text-green-400 transition-colors">
                <Phone className="ml-2 h-5 w-5" />
                <span>+963 951 902 860</span>
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold uppercase tracking-wider text-gray-200 mb-4">تابعنا</h3>
            <div className="flex justify-center md:justify-start space-x-5 space-x-reverse">
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors"><Facebook size={24} /></Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors"><Instagram size={24} /></Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors"><Twitter size={24} /></Link>
              <Link href="#" className="text-gray-400 hover:text-green-400 transition-colors"><Youtube size={24} /></Link>
            </div>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} صحة بوست مارت - العيادة الرقمية الذكية. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
