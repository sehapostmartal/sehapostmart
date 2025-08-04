import dotenv from 'dotenv';
import path from 'path';

// Load environment variables first
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify DATABASE_URL is loaded
if (!process.env.DATABASE_URL) {
  console.error('❌ Error: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

// Import db and schema
import { products, articles } from './src/lib/db/schema';

async function initializeDb() {
  // Dynamically import db after environment variables are set
  const { db } = await import('./src/lib/db');
  return db;
}

async function testInsert() {
  // Initialize db with environment variables loaded
  const db = await initializeDb();
  try {
    console.log('🚀 Starting minimal seed test...');
    
    // Test product data - using exact database column names
    const testProduct = {
      name: 'منتج تجريبي',
      description: 'هذا منتج تجريبي للاختبار',
      price: '100',
      category: 'اختبار',
      imageurl: '/test.jpg',  // Note: all lowercase to match database
      status: 'active',
      benefits: 'فوائد تجريبية',
      usage: 'طريقة استخدام تجريبية'
    };

    // Test article data - using exact database column names
    const testArticle = {
      title: 'مقال تجريبي',
      content: 'هذا محتوى تجريبي للمقال',
      category: 'اختبار',
      imageurl: '/test-article.jpg',  // Note: all lowercase
      status: 'published',
      is_featured: false,  // Using snake_case to match database
      view_count: 0        // Using snake_case to match database
    };

    console.log('🧪 Testing product insertion...');
    const insertedProduct = await db.insert(products).values(testProduct).returning();
    console.log('✅ Product inserted:', insertedProduct[0]);

    console.log('🧪 Testing article insertion...');
    const insertedArticle = await db.insert(articles).values(testArticle).returning();
    console.log('✅ Article inserted:', insertedArticle[0]);

    // Verify data
    const allProducts = await db.select().from(products);
    const allArticles = await db.select().from(articles);
    
    console.log('\n📊 Current database state:');
    console.log(`- Products: ${allProducts.length}`);
    console.log(`- Articles: ${allArticles.length}`);
    
  } catch (error) {
    console.error('❌ Error in minimal seed test:');
    console.error(error);
    
    if (error instanceof Error) {
      console.error('\n🔍 Error Details:');
      console.error(`- Message: ${error.message}`);
      if (error.stack) {
        const stackLines = error.stack.split('\n');
        console.error(`- Stack: ${stackLines.length > 1 ? stackLines[1].trim() : 'N/A'}`);
      }
    }
  }
}

testInsert().then(() => {
  console.log('\n🏁 Test completed');  
  process.exit(0);
}).catch(console.error);
