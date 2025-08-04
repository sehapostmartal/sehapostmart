import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ShoppingCart, Shield, Truck, Leaf, Star, Heart, Share2, ChevronDown, Check } from 'lucide-react';

// Define the Product type based on the schema
export type Product = typeof products.$inferSelect;

// Fetch a single product from the database
async function getProduct(id: string): Promise<Product | null> {
  if (!id) return null;

  try {
    const productResult = await db.select().from(products).where(eq(products.id, id)).limit(1);
    return productResult.length > 0 ? productResult[0] : null;
  } catch (error) {
    console.error(`Database error fetching product ${id}:`, error);
    return null;
  }
}

// The detail page component
export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  const whatsappNumber = "+963951902860";
  const message = `أرغب في طلب منتج: ${product.name}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Breadcrumbs */}
        <nav className="mb-8">
          <ol className="flex items-center text-sm text-gray-500">
            <li className="hover:text-green-600 transition-colors">
              <Link href="/" className="hover:underline">الرئيسية</Link>
            </li>
            <li className="mx-2">/</li>
            <li className="hover:text-green-600 transition-colors">
              <Link href="/products" className="hover:underline">المنتجات</Link>
            </li>
            <li className="mx-2">/</li>
            <li className="text-green-600">{product.name}</li>
          </ol>
        </nav>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2 p-6">
              <div className="relative aspect-square w-full bg-gray-100 rounded-lg overflow-hidden">
                <Image
                  src={product.imageUrl || '/placeholder.svg'}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="md:w-1/2 p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {product.name}
                  </h1>
                  <p className="text-green-600 text-2xl font-bold mb-4">
                    {product.price} ل.س
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center mb-4">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i <= 4 ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                      fill={i <= 4 ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500 mr-2">(12 تقييم)</span>
              </div>

              <p className="text-gray-600 mb-6">
                {product.description || 'لا يوجد وصف متوفر لهذا المنتج'}
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <Truck className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm text-gray-600">
                    التوصيل خلال 2-5 أيام عمل
                  </span>
                </div>
                <div className="flex items-center">
                  <Shield className="h-5 w-5 text-green-500 mr-2" />
                  <span className="text-sm text-gray-600">
                    ضمان الجودة
                  </span>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white flex-1 py-6 text-lg"
                  asChild
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <ShoppingCart className="h-5 w-5 ml-2" />
                    اطلب الآن
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="px-6 pb-6">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">الوصف</TabsTrigger>
                <TabsTrigger value="details">التفاصيل</TabsTrigger>
                <TabsTrigger value="reviews">التقييمات</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="mt-6">
                <div className="prose max-w-none">
                  <p>
                    {product.description || 'لا يوجد وصف مفصل متوفر لهذا المنتج'}
                  </p>
                </div>
              </TabsContent>
              <TabsContent value="details" className="mt-6">
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-medium text-gray-900">المكونات</h3>
                    <p className="mt-2 text-gray-600">
                      {product.ingredients || 'لا توجد معلومات عن المكونات'}
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h3 className="font-medium text-gray-900">طريقة الاستخدام</h3>
                    <p className="mt-2 text-gray-600">
                      {product.usageInstructions || 'لا توجد تعليمات استخدام'}
                    </p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-600 font-medium">م</span>
                      </div>
                    </div>
                    <div className="mr-3">
                      <div className="flex items-center">
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i <= 4 ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                              fill={i <= 4 ? 'currentColor' : 'none'}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 mr-2">منذ أسبوع</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        منتج رائع وجميل، أنصح به
                      </p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">منتجات ذات صلة</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Card key={item} className="overflow-hidden">
                <div className="relative aspect-square">
                  <Image
                    src={`/products/product-${item}.jpg`}
                    alt={`منتج ${item}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium text-gray-900 mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-green-600 font-bold">{product.price} ل.س</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-green-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Truck className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">توصيل سريع</h3>
            <p className="text-sm text-gray-500">توصيل لجميع المحافظات</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-green-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">جودة مضمونة</h3>
            <p className="text-sm text-gray-500">منتجات أصلية 100%</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm text-center">
            <div className="bg-green-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Headset className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">دعم فني</h3>
            <p className="text-sm text-gray-500">متاح على مدار الساعة</p>
          </div>
        </div>
      </div>
    </div>
  );
}
