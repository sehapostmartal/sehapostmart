import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[url('/patterns/subtle-pattern.svg')] opacity-5"></div>
      
      <div className="relative z-10 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-4 animate-fade-in-down">
          العيادة الرقمية الذكية
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-2xl mx-auto animate-fade-in-up">
          بوابتك الموثوقة لصحة طبيعية وحياة متوازنة. احصل على توصيات ذكية ومنتجات مختارة بعناية.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <Link 
            href="/ai-consultation"
            className="w-full sm:w-auto bg-green-600 text-white font-bold py-4 px-10 rounded-lg text-lg hover:bg-green-700 transition-all duration-300 shadow-lg transform hover:scale-105"
          >
            ابدأ استشارتك الذكية
          </Link>
          <Link 
            href="/products"
            className="w-full sm:w-auto bg-transparent text-green-700 font-semibold py-4 px-10 rounded-lg text-lg border-2 border-green-600 hover:bg-green-50 transition-all duration-300"
          >
            تصفح المنتجات
          </Link>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ArrowDown className="text-gray-400" size={28} />
      </div>
    </section>
  );
}
