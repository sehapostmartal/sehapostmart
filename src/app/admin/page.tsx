import { redirect } from 'next/navigation';

// This page will be the default landing spot for a logged-in admin.
// It immediately redirects to the more useful products management page.
export default function AdminRootPage() {
  redirect('/admin/products');
}
