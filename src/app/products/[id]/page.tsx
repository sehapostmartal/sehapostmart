import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import { ProductClient } from '@/components/product/product-client';

// Define the expected product type for the ProductClient component
type ProductForClient = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
};

// Fetch a single product from the database
async function getProduct(id: string): Promise<ProductForClient | null> {
  if (!id) return null;

  try {
    const productResult = await db
      .select()
      .from(products)
      .where(eq(products.id, id))
      .limit(1);
      
    const product = productResult[0];
    if (!product) return null;

    // Transform the product to match the expected type
    return {
      id: product.id,
      name: product.name,
      description: product.description || '', // Handle null description
      price: typeof product.price === 'string' ? parseFloat(product.price) : product.price,
      imageUrl: product.imageUrl || '/placeholder-product.jpg', // Default image
      category: product.category || 'غير مصنف' // Default category
    };
  } catch (error) {
    console.error(`Database error fetching product ${id}:`, error);
    return null;
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  return <ProductClient product={product} />;
}
