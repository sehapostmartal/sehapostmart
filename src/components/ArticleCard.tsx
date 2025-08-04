import Link from 'next/link';
import Image from 'next/image';
import { articles } from '@/lib/db/schema';

// Define the Article type based on the schema
type Article = {
  id: string;
  title: string;
  content: string | null;
  category: string;
  status: string;
  imageUrl?: string | null;
  isFeatured: boolean;
  viewCount: number;
  createdAt: Date | null;
};

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  // Truncate content for consistent card height
  const previewContent = article.content 
    ? `${article.content.substring(0, 100)}${article.content.length > 100 ? '...' : ''}` 
    : 'لا يوجد معاينة للمحتوى.';

  return (
    <Link href={`/blog/${article.id}`} className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
      <div className="flex flex-col h-full">
        {article.imageUrl && (
          <Image src={article.imageUrl} alt={article.title} width={500} height={300} className="w-full h-48 object-cover" />
        )}
        <div className="p-6 flex flex-col flex-grow">
          <p className="text-sm text-gray-500 mb-2" style={{ fontFamily: 'Tajawal, sans-serif' }}><span className="font-semibold">الفئة:</span> {article.category}</p>
          <h3 className="text-xl font-bold text-gray-800 mb-2 truncate" style={{ fontFamily: 'Tajawal, sans-serif' }}>{article.title}</h3>
          <p className="text-gray-600 text-sm mb-4 flex-grow" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            {previewContent}
          </p>
          <p className="text-green-600 group-hover:text-green-800 font-semibold mt-auto" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            اقرأ المزيد ←
          </p>
        </div>
      </div>
    </Link>
  );
}
