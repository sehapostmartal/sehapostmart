import Link from 'next/link';
import { Leaf, BookOpen, BrainCircuit, Star, LucideProps } from 'lucide-react';

const services = [
  {
    icon: (props: LucideProps) => <Leaf {...props} />,
    title: 'منتجات طبيعية',
    description: 'مختارة بعناية لضمان أعلى جودة وفعالية لصحتك.',
    href: '/products',
  },
  {
    icon: (props: LucideProps) => <BookOpen {...props} />,
    title: 'محتوى معرفي غني',
    description: 'مقالات وأدلة مبنية على خبرة لمساعدتك على فهم صحتك بشكل أفضل.',
    href: '/blog',
  },
  {
    icon: (props: LucideProps) => <BrainCircuit {...props} />,
    title: 'استشارات ذكية',
    description: 'احصل على توصيات فورية من خبيرنا الرقمي المدعوم بالذكاء الاصطناعي.',
    href: '/ai-consultation',
  },
  {
    icon: (props: LucideProps) => <Star {...props} />,
    title: 'عضوية ومزايا حصرية',
    description: 'انضم إلينا للحصول على خصومات دائمة ودعم شخصي مستمر.',
    href: '/help-center',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            لماذا تختار صحة بوست مارت؟
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            نحن لا نبيع المنتجات فحسب، بل نقدم لك نظامًا صحيًا متكاملًا مبنيًا على المعرفة والثقة، مصمم لتمكين رحلتك نحو العافية.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link href={service.href} key={service.title} className="group block p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200">
                <Icon size={40} className="text-green-600 mb-5" strokeWidth={1.5} />
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed group-hover:text-gray-600 transition-colors">
                  {service.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
