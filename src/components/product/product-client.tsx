'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Shield, Truck, Leaf, Star, Heart, Share2, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductClientProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: string;
    benefits?: string;
    usage?: string;
    ingredients?: string;
  };
}

export function ProductClient({ product }: ProductClientProps) {
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  
  const whatsappNumber = "+963951902860";
  const message = `أرغب في طلب منتج: ${product.name} - الكمية: ${quantity}`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: quantity
    });
  };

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
            <li className="text-gray-700 font-medium" aria-current="page">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Main Product Section */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Product Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 md:p-6 flex items-center justify-center">
              <Image
                src={product.imageUrl || '/placeholder-product.jpg'}
                alt={product.name}
                width={600}
                height={600}
                className="object-contain max-h-[500px] w-full"
                priority
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <button 
                  key={i} 
                  className="aspect-square border rounded-lg overflow-hidden hover:border-green-500 transition-colors"
                  onClick={() => {/* Handle thumbnail click */}}
                >
                  <Image
                    src={product.imageUrl || '/placeholder-product.jpg'}
                    alt={`${product.name} - ${i}`}
                    width={120}
                    height={120}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Category & Actions */}
            <div className="flex justify-between items-start">
              <Badge variant="secondary" className="text-sm font-medium">
                {product.category}
              </Badge>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-900">
                  <Share2 size={20} />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-900">
                  <Heart size={20} className="text-gray-400 hover:text-red-500" />
                </Button>
              </div>
            </div>

            {/* Title & Price */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>
                <span className="text-sm text-gray-500">(24 تقييم)</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">{product.price} ل.س</span>
              <span className="text-sm text-gray-500 line-through">
                {Math.round(product.price * 1.2)} ل.س
              </span>
              <Badge className="bg-green-50 text-green-700">خصم 20%</Badge>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center border rounded-lg overflow-hidden bg-white">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-none hover:bg-gray-100"
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                >
                  <span className="sr-only">نقص</span>
                  <span className="text-xl -mt-1">-</span>
                </Button>
                <span className="px-4 w-12 text-center border-x border-gray-200">
                  {quantity}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="rounded-none hover:bg-gray-100"
                  onClick={() => setQuantity(prev => prev + 1)}
                >
                  <span className="sr-only">زيادة</span>
                  <span className="text-xl -mt-1">+</span>
                </Button>
              </div>
              <Button 
                size="lg" 
                className="flex-1 bg-green-600 hover:bg-green-700 transition-colors duration-200"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="ml-2 h-5 w-5" />
                أضف إلى السلة
              </Button>
            </div>

            {/* Buy Now Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full border-green-600 text-green-700 hover:bg-green-50 hover:text-green-800 transition-colors duration-200"
              >
                <span className="ml-2">💬</span>
                اطلب الآن عبر واتساب
              </Button>
            </a>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-5 w-5 text-green-600" />
                <span>شحن سريع</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-5 w-5 text-green-600" />
                <span>ضمان الجودة</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Leaf className="h-5 w-5 text-green-600" />
                <span>منتج طبيعي</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-5 w-5 text-green-600" />
                <span>متوفر في المخزون</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="mt-16">
          <Tabs 
            defaultValue="description" 
            className="w-full"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger 
                value="description" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md py-2 transition-all"
              >
                الوصف
              </TabsTrigger>
              <TabsTrigger 
                value="ingredients" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md py-2 transition-all"
              >
                المكونات
              </TabsTrigger>
              <TabsTrigger 
                value="reviews" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md py-2 transition-all"
              >
                التقييمات
              </TabsTrigger>
            </TabsList>
            
            {/* Description Tab */}
            <TabsContent value="description" className="text-gray-600 leading-relaxed">
              <div className="prose prose-p:leading-relaxed prose-headings:font-bold prose-headings:text-gray-900 max-w-3xl mx-auto">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">تفاصيل المنتج</h3>
                <p className="text-gray-700">{product.description}</p>
                
                {product.benefits && (
                  <div className="mt-6">
                    <h4 className="text-lg font-medium text-gray-900 mb-3">فوائد المنتج</h4>
                    <div className="space-y-2">
                      {product.benefits.split('\n').map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{benefit.trim()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {product.usage && (
                  <div className="mt-6">
                    <h4 className="text-lg font-medium text-gray-900 mb-3">طريقة الاستخدام</h4>
                    <p className="text-gray-700">{product.usage}</p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            {/* Ingredients Tab */}
            <TabsContent value="ingredients" className="text-gray-600">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">المكونات</h3>
                {product.ingredients ? (
                  <div className="prose prose-p:leading-relaxed prose-li:my-1.5">
                    <ul className="list-disc pr-5 space-y-2">
                      {product.ingredients.split('\n').map((ingredient, i) => (
                        <li key={i} className="text-gray-700">
                          {ingredient.trim()}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">لا توجد معلومات عن المكونات متوفرة حالياً</p>
                )}
              </div>
            </TabsContent>
            
            {/* Reviews Tab */}
            <TabsContent value="reviews" className="text-gray-600">
              <div className="max-w-3xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">تقييمات العملاء</h3>
                    <div className="flex items-center mt-1">
                      <div className="flex text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} size={20} fill="currentColor" className="w-5 h-5" />
                        ))}
                      </div>
                      <span className="mr-2 text-gray-500">4.8 من 5 (24 تقييم)</span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                    اكتب تقييمك
                  </Button>
                </div>
                
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">محمد أحمد</h4>
                          <div className="flex items-center mt-1">
                            <div className="flex text-amber-400">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={16} fill="currentColor" className="w-4 h-4" />
                              ))}
                            </div>
                            <span className="mr-1 text-sm text-gray-500">منذ 3 أيام</span>
                          </div>
                        </div>
                      </div>
                      <p className="mt-3 text-gray-700">
                        منتج رائع جداً وفعّال، أنصح به الجميع. الجودة ممتازة والسعر معقول مقارنة بالمنتجات الأخرى.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center md:text-right">منتجات ذات صلة</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[1, 2, 3, 4].map((item) => (
              <Link href={`/products/product-${item}`} key={item} className="group block">
                <Card className="overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
                  <div className="relative aspect-square bg-gray-50">
                    <Image
                      src={product.imageUrl || '/placeholder-product.jpg'}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-colors duration-300" />
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 h-12">
                      {product.name} {item}
                    </h3>
                    <div className="mt-auto">
                      <div className="flex justify-between items-center">
                        <span className="text-green-600 font-bold text-lg">{product.price} ل.س</span>
                        <Button size="sm" variant="ghost" className="text-gray-500 hover:bg-green-50 hover:text-green-600">
                          <ShoppingCart className="h-4 w-4" />
                          <span className="mr-1">أضف</span>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Link href="/products">
              <Button variant="outline" className="border-green-600 text-green-700 hover:bg-green-50">
                عرض المزيد من المنتجات
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
