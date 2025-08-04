import dotenv from 'dotenv';
import path from 'path';
import { db } from './src/lib/db';
import { products } from './src/lib/db/schema';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify DATABASE_URL is loaded
if (!process.env.DATABASE_URL) {
  console.error('❌ Error: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

async function testInsert() {
  try {
    console.log('🚀 Starting simple insert test...');
    
    // Simple test data
    const testProduct = {
      name: 'اختبار بسيط',
      price: '10',
      category: 'اختبار',
      status: 'active',
      description: 'هذا اختبار بسيط',
      imageurl: '/test.jpg'
    };

    console.log('🔄 Inserting test product...');
    const result = await db.insert(products).values(testProduct).returning();
    console.log('✅ Insert result:', result);
    
    // Verify
    const allProducts = await db.select().from(products);
    console.log('📊 All products:', allProducts);
    
  } catch (error) {
    console.error('❌ Error in simple test:');
    console.error(error);
  }
}

testInsert().then(() => {
  console.log('\n🏁 Test completed');
  process.exit(0);
}).catch(console.error);
