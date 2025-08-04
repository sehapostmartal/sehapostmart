import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const allProducts = await db.select().from(products).where(eq(products.status, 'active'));
    return NextResponse.json(allProducts, { status: 200 });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'An error occurred while fetching products.' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const newProductData = await req.json();

    const { name, price, category } = newProductData;
    if (!name || !price || !category) {
      return NextResponse.json(
        { error: 'Missing required fields: name, price, and category are required.' },
        { status: 400 }
      );
    }

    const [insertedProduct] = await db
      .insert(products)
      .values(newProductData)
      .returning();

    return NextResponse.json(insertedProduct, { status: 201 });
  } catch (error) {
    console.error('Error adding product:', error);
    return NextResponse.json(
      { error: 'An error occurred while adding the product.' },
      { status: 500 }
    );
  }
}
