import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function CallToActionSection() {
  return (
    <section className="bg-slate-800 text-white">
      <div 
        className="container mx-auto px-4 py-20 md:py-28 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/patterns/green-circuit-board.svg')" }}
      >
        <div className="bg-slate-800/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl max-w-4xl mx-auto text-center shadow-2xl border border-slate-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">بوابتك نحو صحة أفضل تبدأ هنا</h2>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            سواء كنت تبحث عن منتج معين، أو تحتاج إلى استشارة، أو ترغب في الانضمام إلى عائلتنا، نحن هنا لمساعدتك في كل خطوة.
          </p>
          <Link 
            href="/help-center" 
            className="inline-flex items-center gap-3 bg-green-500 text-white font-bold py-4 px-10 rounded-lg text-lg hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-green-500/40 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
          >
            <span>ابدأ رحلتك الصحية</span>
            <ChevronLeft size={24} />
          </Link>
        </div>
      </div>
    </section>
  );
}
