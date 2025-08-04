'use server';

import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

function validateFormData(formData: FormData) {
  const title = formData.get('title') as string;
  const category = formData.get('category') as string;
  const content = formData.get('content') as string;

  if (!title || !category || !content) {
    return { success: false, message: 'العنوان، الفئة، والمحتوى حقول مطلوبة.' };
  }

  return { success: true, message: '' };
}

export async function createArticle(prevState: any, formData: FormData) {
  const validation = validateFormData(formData);
  if (!validation.success) {
    return { message: validation.message };
  }

  try {
    await db.insert(articles).values({
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      content: formData.get('content') as string,
      imageUrl: formData.get('imageUrl') as string,
    });
  } catch (error) {
    console.error('Failed to create article:', error);
    return { message: 'خطأ في قاعدة البيانات: فشل إنشاء المقال.' };
  }

  revalidatePath('/admin/articles');
  redirect('/admin/articles');
}

export async function updateArticle(id: string, prevState: any, formData: FormData) {
  const validation = validateFormData(formData);
  if (!validation.success) {
    return { message: validation.message };
  }

  try {
    await db.update(articles)
      .set({
        title: formData.get('title') as string,
        category: formData.get('category') as string,
        content: formData.get('content') as string,
        imageUrl: formData.get('imageUrl') as string,
      })
      .where(eq(articles.id, id));
  } catch (error) {
    console.error('Failed to update article:', error);
    return { message: 'خطأ في قاعدة البيانات: فشل تحديث المقال.' };
  }

  revalidatePath('/admin/articles');
  redirect('/admin/articles');
}

export async function toggleArticleStatus(id: string, currentStatus: 'active' | 'archived') {
  const newStatus = currentStatus === 'active' ? 'archived' : 'active';
  try {
    await db.update(articles).set({ status: newStatus }).where(eq(articles.id, id));
  } catch (error) {
    console.error('Failed to toggle article status:', error);
    return { message: 'خطأ في قاعدة البيانات: فشل تحديث الحالة.' };
  }

  revalidatePath('/admin/articles');
}
