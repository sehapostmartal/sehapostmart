'use client';

import { useFormState, useFormStatus } from 'react-dom';
import type { articles } from '@/lib/db/schema';

type Article = typeof articles.$inferSelect;

function SubmitButton({ buttonText }: { buttonText: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full px-6 py-3 text-lg font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
    >
      {pending ? 'جاري الحفظ...' : buttonText}
    </button>
  );
}

interface ArticleFormProps {
  action: (prevState: any, formData: FormData) => Promise<{ message: string } | undefined>;
  initialData?: Article | null;
  buttonText: string;
}

export default function ArticleForm({ action, initialData, buttonText }: ArticleFormProps) {
  const [state, dispatch] = useFormState(action, { message: '' });

  return (
    <form action={dispatch} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 text-right">عنوان المقال</label>
        <input type="text" name="title" id="title" defaultValue={initialData?.title} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
      </div>
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 text-right">الفئة</label>
        <input type="text" name="category" id="category" defaultValue={initialData?.category} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
      </div>
      <div>
        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 text-right">رابط الصورة</label>
        <input type="text" name="imageUrl" id="imageUrl" defaultValue={initialData?.imageUrl ?? ''} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500" />
      </div>
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 text-right">المحتوى</label>
        <textarea name="content" id="content" rows={15} defaultValue={initialData?.content ?? ''} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"></textarea>
      </div>

      {state?.message && <p className="text-sm text-red-600 text-center">{state.message}</p>}

      <div className="pt-6 border-t border-gray-200">
        <SubmitButton buttonText={buttonText} />
      </div>
    </form>
  );
}
