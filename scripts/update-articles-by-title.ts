import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import { eq } from 'drizzle-orm';
import postgres from 'postgres';
import { articles } from '../src/lib/db/schema';

// Database connection
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const client = postgres(connectionString);
const db = drizzle(client);

// Article updates - title must match exactly
const articleUpdates = [
  {
    title: "أهمية فيتامين د: المصادر والفوائد",
    content: `# أهمية فيتامين د: المصادر والفوائد

## مقدمة
فيتامين د، المعروف بفيتامين أشعة الشمس، يلعب دوراً حيوياً في صحة العظام والمناعة. على الرغم من أهميته، يعاني الكثيرون من نقص فيتامين د دون أن يدركوا ذلك. في هذا المقال، سنستكشف أهمية فيتامين د، مصادره الطبيعية، وأفضل الطرق لضمان حصولك على الكمية الكافية منه.

## فوائد فيتامين د
1. **تعزيز صحة العظام**: يساعد فيتامين د الجسم على امتصاص الكالسيوم، مما يحمي من هشاشة العظام.
2. **تقوية المناعة**: يدعم فيتامين د جهاز المناعة في مكافحة الالتهابات والأمراض.
3. **تحسين المزاج**: يرتبط انخفاض مستويات فيتامين د بالاكتئاب واضطرابات المزاج.

## المصادر الطبيعية
- التعرض لأشعة الشمس المباشرة لمدة 10-15 دقيقة يومياً
- الأسماك الدهنية مثل السلمون والتونة
- صفار البيض والأطعمة المدعمة

## نصائح عملية
- قم بفحص مستوى فيتامين د لديك بانتظام
- استشر طبيبك قبل تناول المكملات الغذائية
- اجمع بين المصادر الغذائية والتعرض المعتدل للشمس

## الخلاصة
فيتامين د عنصر غذائي أساسي لا يمكن الاستغناء عنه. تأكد من حصولك على الكمية الكافية منه من خلال نظام غذائي متوازن والتعرض الكافي لأشعة الشمس.`
  },
  // Add more articles here as needed
];

async function updateArticles() {
  console.log('Starting article updates...');
  
  for (const update of articleUpdates) {
    try {
      console.log(`Updating article: "${update.title}"`);
      
      const result = await db
        .update(articles)
        .set({ content: update.content })
        .where(eq(articles.title, update.title))
        .returning();
      
      if (result.length > 0) {
        console.log(`✅ Successfully updated: "${update.title}"`);
      } else {
        console.warn(`⚠️  Article not found: "${update.title}"`);
      }
    } catch (error) {
      console.error(`❌ Error updating article "${update.title}":`, error);
    }
  }
  
  console.log('Article update process completed');
  process.exit(0);
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
  process.exit(1);
});

// Run the update
updateArticles().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
