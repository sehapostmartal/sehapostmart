import { Handshake, ShieldCheck, BookOpen, Mail, MessageCircle, BrainCircuit, LucideProps } from 'lucide-react';

export default function AboutPage() {
  const whatsappNumber = "+963951902860";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const email = "sehapostmartall@gmail.com";

  const valueProps: { icon: (props: LucideProps) => JSX.Element; title: string; description: string; }[] = [
    {
      icon: (props) => <Handshake {...props} />,
      title: 'دعم شخصي ومتابعة',
      description: 'نحن لا نتركك وحدك بعد الشراء. نقدم لك الدعم والمتابعة للإجابة على جميع أسئلتك.',
    },
    {
      icon: (props) => <ShieldCheck {...props} />,
      title: 'شفافية كاملة ومصداقية',
      description: 'نوضح لك كل الطرق المتاحة للحصول على أفضل سعر، ونقدم معلومات مبنية على أسس علمية.',
    },
    {
      icon: (props) => <BookOpen {...props} />,
      title: 'محتوى معرفي موثوق',
      description: 'مقالاتنا وأدلتنا تساعدك على فهم صحتك بشكل أفضل لاتخاذ قرارات مستنيرة.',
    },
    {
      icon: (props) => <BrainCircuit {...props} />,
      title: 'العيادة الرقمية الذكية',
      description: 'استفد من خبيرنا الرقمي للحصول على توصيات فورية ومخصصة لحالتك الصحية.',
    },
  ];

  return (
    <main className="bg-slate-50">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Header Section */}
        <section className="text-center max-w-4xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            عن صحة بوست مارت
          </h1>
          <p className="text-lg md:text-xl text-gray-500">
            مهمتنا، رؤيتنا، والقيم التي تدفعنا لخدمتك بشكل أفضل كل يوم.
          </p>
        </section>

        {/* Mission & Vision Section */}
        <section className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">مهمتنا</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              تتجاوز مجرد بيع المنتجات. نحن نؤمن بتمكين الأفراد لاتخاذ قرارات صحية مستنيرة. نسعى لنكون مصدرك الموثوق للمعلومات والحلول الطبيعية، مع التزام كامل بالشفافية والمصداقية.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">رؤيتنا</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              أن نكون الوجهة الأولى في العالم العربي للصحة الطبيعية المتكاملة، حيث يجد كل شخص الأدوات والمعرفة اللازمة لتحقيق حياة متوازنة وصحية، مدعومة بأحدث التقنيات الذكية.
            </p>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-16">لماذا تثق بنا؟</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, index) => {
              const Icon = prop.icon;
              return (
                <div key={index} className="text-center p-8 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col items-center">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mx-auto mb-6">
                    <Icon className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{prop.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{prop.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Us Section */}
        <section className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">هل لديك استفسار؟ تواصل معنا</h2>
          <p className="text-center text-gray-500 mb-8">فريقنا جاهز لمساعدتك. اختر الطريقة الأنسب لك.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-3 text-lg font-bold bg-whatsapp-green text-white py-3 px-8 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105">
              <MessageCircle className="h-6 w-6" />
              <span>تواصل عبر واتساب</span>
            </a>
            <a href={`mailto:${email}`} className="w-full sm:w-auto flex items-center justify-center gap-3 text-lg font-bold bg-gray-700 text-white py-3 px-8 rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105">
              <Mail className="h-6 w-6" />
              <span>أرسل بريدًا إلكترونيًا</span>
            </a>
          </div>
        </section>

      </div>
    </main>
  );
}
