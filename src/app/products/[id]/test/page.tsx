import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { notFound } from 'next/navigation';

// Define the Product type based on the schema
type Product = typeof products.$inferSelect;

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

export default async function TestProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-green-600 text-xl font-bold">{product.price} ل.س</p>
        <p className="mt-4">{product.description || 'لا يوجد وصف'}</p>
      </div>
    </div>
  );
}
