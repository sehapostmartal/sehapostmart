import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TawkToWidget from '@/components/TawkToWidget';
import { CartProvider } from '@/context/CartContext';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'sehapostmart - العيادة الرقمية الذكية',
  description: 'بوابتك الصحية للمعرفة والحلول الطبيعية. احصل على استشارة من طبيبنا الرقمي الذكي وتعرف على أفضل المكملات الغذائية.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.className} flex flex-col min-h-screen bg-gray-50`}>
        <CartProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <TawkToWidget />
        </CartProvider>
      </body>
    </html>
  );
}
