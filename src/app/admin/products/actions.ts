'use server';

import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// This is a simplified validation. In a real-world app, use a library like Zod.
function validateFormData(formData: FormData) {
  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const price = formData.get('price') as string;

  if (!name || !category || !price) {
    return { success: false, message: 'الاسم، الفئة، والسعر حقول مطلوبة.' };
  }
  if (isNaN(parseFloat(price))) {
    return { success: false, message: 'يجب أن يكون السعر رقمًا صالحًا.' };
  }

  return { success: true, message: '' };
}

export async function createProduct(prevState: any, formData: FormData) {
  const validation = validateFormData(formData);
  if (!validation.success) {
    return { message: validation.message };
  }

  try {
    await db.insert(products).values({
      name: formData.get('name') as string,
      category: formData.get('category') as string,
      price: String(parseFloat(formData.get('price') as string)),
      description: formData.get('description') as string,
      benefits: formData.get('benefits') as string,
      usage: formData.get('usage') as string,
      ingredients: formData.get('ingredients') as string,
      imageUrl: formData.get('imageUrl') as string,
      // Status defaults to 'active' in the schema
    });
  } catch (error) {
    console.error('Failed to create product:', error);
    return { message: 'خطأ في قاعدة البيانات: فشل إنشاء المنتج.' };
  }

  // Revalidate the products page to show the new product
  revalidatePath('/admin/products');
  // Redirect back to the products list
  redirect('/admin/products');
}

export async function updateProduct(id: string, prevState: any, formData: FormData) {
  const validation = validateFormData(formData);
  if (!validation.success) {
    return { message: validation.message };
  }

  try {
    await db.update(products)
      .set({
        name: formData.get('name') as string,
        category: formData.get('category') as string,
        price: String(parseFloat(formData.get('price') as string)),
        description: formData.get('description') as string,
        benefits: formData.get('benefits') as string,
        usage: formData.get('usage') as string,
        ingredients: formData.get('ingredients') as string,
        imageUrl: formData.get('imageUrl') as string,
      })
      .where(eq(products.id, id));
  } catch (error) {
    console.error('Failed to update product:', error);
    return { message: 'خطأ في قاعدة البيانات: فشل تحديث المنتج.' };
  }

  revalidatePath('/admin/products');
  redirect('/admin/products');
}

export async function toggleProductStatus(id: string, currentStatus: 'active' | 'archived') {
  const newStatus = currentStatus === 'active' ? 'archived' : 'active';
  try {
    await db.update(products).set({ status: newStatus }).where(eq(products.id, id));
  } catch (error) {
    console.error('Failed to toggle product status:', error);
    // In a real app, you'd return a more specific error message.
    return { message: 'خطأ في قاعدة البيانات: فشل تحديث الحالة.' };
  }

  revalidatePath('/admin/products');
}
