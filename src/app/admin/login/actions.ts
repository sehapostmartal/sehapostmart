'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function authenticate(prevState: string | undefined, formData: FormData) {
  const password = formData.get('password');

  // IMPORTANT: This password should be set in your .env.local file
  // For example: ADMIN_PASSWORD="your-super-secret-password"
  if (password === process.env.ADMIN_PASSWORD) {
    const cookieStore = cookies();
    cookieStore.set('sehapostmart-auth', 'true', {
      httpOnly: true, // Prevents client-side JS from accessing the cookie
      secure: process.env.NODE_ENV === 'production', // Only send cookie over HTTPS in production
      maxAge: 60 * 60 * 24, // 1 day
      path: '/', // Cookie is available for all paths
    });
    
    redirect('/admin');
  } else {
    return 'Invalid password. Please try again.';
  }
}
