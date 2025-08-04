"use client";

import { useState, FormEvent } from 'react';
import { CheckCircle, Gift, Tag, Info, ShoppingCart, Users, MapPin, MessageCircle } from 'lucide-react';

// Reusable Registration Form Component
const RegistrationForm = () => {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">شكرًا لك!</h2>
        <p className="text-lg text-gray-600">تم استلام طلبك بنجاح وسنتواصل معك قريبًا عبر الواتساب.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">نموذج طلب التسجيل للحصول على الخصم</h3>
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">الاسم الكامل</label>
        <input id="fullName" type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" required />
      </div>
      <div>
        <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700">رقم الواتساب (مع رمز الدولة)</label>
        <input id="whatsapp" type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" placeholder="+964 123 456 7890" required />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">البريد الإلكتروني</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" required />
      </div>
      <div className="text-center pt-4">
        <button type="submit" className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-lg font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">أرسل طلب التسجيل</button>
      </div>
    </form>
  );
};

export default function HelpCenterPage() {
  const services = [
    { icon: <Info className="h-8 w-8 text-blue-500" />, text: 'معلومات عن الشركة' },
    { icon: <ShoppingCart className="h-8 w-8 text-blue-500" />, text: 'المساعدة في الطلب أونلاين' },
    { icon: <Users className="h-8 w-8 text-blue-500" />, text: 'شرح العضوية وفرصة العمل' },
    { icon: <MapPin className="h-8 w-8 text-blue-500" />, text: 'إرشادك لأقرب فرع' },
  ];

  const whatsappNumber = "+963951902860";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <main className="container mx-auto px-4 py-12" style={{ fontFamily: 'Tajawal, sans-serif' }}>
      <div className="max-w-5xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          دليلك الكامل للحصول على منتجات DXN والمساعدة الشخصية
        </h1>
      </div>

      {/* How to Buy Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">طرق الحصول على المنتجات (مع خصم)</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-xl border-2 border-green-500">
            <div className="flex items-center justify-center mb-6">
              <Gift className="h-10 w-10 text-green-500 mr-4" />
              <h3 className="text-2xl font-bold text-gray-800">الطريقة الموصى بها: عضوية مجانية بخصم دائم</h3>
            </div>
            <p className="text-gray-600 mb-6">احصل على خصم دائم على جميع المنتجات، واجمع نقاطًا يمكنك تحويلها إلى مكافآت مالية. سجل الآن مجانًا بالكامل.</p>
            <RegistrationForm />
          </div>
          <div className="bg-gray-50 p-8 rounded-lg shadow-xl">
            <div className="flex items-center justify-center mb-6">
              <Tag className="h-10 w-10 text-purple-500 mr-4" />
              <h3 className="text-2xl font-bold text-gray-800">الطريقة الفورية: استخدم كود الخصم مباشرة</h3>
            </div>
            <p className="text-gray-600 mb-6">إذا كنت لا ترغب بالتسجيل الآن، يمكنك استخدام كود عضويتنا العالمي للحصول على خصم فوري عند الشراء من أي فرع لـDXN حول العالم.</p>
            <div className="text-center bg-purple-100 border-l-4 border-purple-500 text-purple-700 p-6 rounded-md">
              <p className="text-lg mb-2">استخدم هذا الكود عند الدفع:</p>
              <p className="text-4xl font-bold tracking-widest bg-white py-4 rounded-md shadow-inner">819026838</p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Support Section */}
      <section className="bg-blue-50 p-12 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">خدماتنا ومساعدتنا الشخصية المجانية</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center flex flex-col items-center">
              <div className="mb-4">{service.icon}</div>
              <p className="text-lg font-semibold text-gray-700">{service.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center py-4 px-8 border border-transparent shadow-sm text-lg font-medium rounded-md text-white bg-whatsapp-green hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
            <MessageCircle className="mr-3 h-6 w-6" />
            تواصل معنا عبر الواتساب للاستفادة من هذه الخدمات
          </a>
        </div>
      </section>

    </main>
  );
}
