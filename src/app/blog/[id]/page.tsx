import { db } from '@/lib/db';
import { articles } from '@/lib/db/schema';
import { eq, and } from 'drizzle-orm';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import BlogCTA from '@/components/BlogCTA';
import { incrementArticleViewCount } from '@/lib/actions/articles';

// Define the Article type
export type Article = typeof articles.$inferSelect;

// Fetch a single article
async function getArticle(id: string): Promise<Article | null> {
  if (!id) return null;

  try {
    const articleResult = await db.select().from(articles).where(and(eq(articles.id, id), eq(articles.status, 'active'))).limit(1);
    return articleResult.length > 0 ? articleResult[0] : null;
  } catch (error) {
    console.error('Database Error fetching article:', error);
    return null;
  }
}

// The detail page component
export default async function ArticleDetailPage({ params }: { params: { id: string } }) {
  const article = await getArticle(params.id);

  if (!article) {
    notFound();
  }

  // Increment view count for this article
  // We don't await this to avoid blocking the page render
  incrementArticleViewCount(article.id).catch(error => 
    console.error('Failed to increment view count:', error)
  );

  return (
    <main className="bg-slate-50">
      {/* Article Header */}
      <section className="bg-white py-12 md:py-16">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className="text-lg font-semibold text-green-600 mb-2">{article.category}</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">{article.title}</h1>
          {article.createdAt && (
            <p className="text-md text-gray-400 mt-4">نُشر في {new Date(article.createdAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Main Content */}
          <article className="w-full lg:w-2/3">
            {/* Optional Cover Image */}
            {article.imageUrl && (
              <div className="mb-8 rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  width={1200}
                  height={600}
                  className="w-full object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Content */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
              {article.content ? (
                <div className="prose prose-lg max-w-none 
                  prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
                  prose-headings:text-gray-800 prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
                  prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
                  prose-a:text-green-600 hover:prose-a:text-green-700 prose-a:underline
                  prose-ul:list-disc prose-ul:pl-6 prose-ul:my-4
                  prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-4
                  prose-li:my-1
                  prose-blockquote:border-r-4 prose-blockquote:border-green-500 prose-blockquote:pr-4 prose-blockquote:my-4 prose-blockquote:italic
                  prose-img:rounded-lg prose-img:shadow-md prose-img:my-6 prose-img:mx-auto
                  leading-relaxed">
                  <ReactMarkdown rehypePlugins={[rehypeRaw]}>
                    {article.content}
                  </ReactMarkdown>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">عذراً، لا يوجد محتوى متاح لهذه المقالة حالياً.</p>
                </div>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="w-full lg:w-1/3">
            <div className="sticky top-24">
              <BlogCTA />
            </div>
          </aside>

        </div>
      </div>
    </main>
  );
}
