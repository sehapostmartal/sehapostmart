import postgres from 'postgres';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables first
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify DATABASE_URL is loaded
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('❌ Error: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

// Type assertion since we've verified dbUrl is defined
const databaseUrl: string = dbUrl;

async function testDirectDb() {
  console.log('🚀 Starting direct database test...');
  console.log(`🔗 Using database URL: ${databaseUrl.substring(0, 20)}...`);

  const sql = postgres(databaseUrl, { max: 1 });

  try {
    // Test connection
    console.log('🔌 Testing database connection...');
    const result = await sql`SELECT 1 as test`;
    console.log('✅ Connection test result:', result[0]);

    // Test inserting a product
    console.log('\n🔄 Testing product insertion...');
    const insertResult = await sql`
      INSERT INTO products (
        name, 
        description, 
        price, 
        category, 
        imageurl, 
        status
      ) VALUES (
        'اختبار مباشر',
        'هذا اختبار إدراج مباشر',
        '50.00',
        'اختبار',
        '/test.jpg',
        'active'
      ) RETURNING *;
    `;
    
    console.log('✅ Insert result:', insertResult[0]);

    // Verify the data was inserted
    console.log('\n🔍 Verifying data...');
    const products = await sql`SELECT * FROM products WHERE name = 'اختبار مباشر'`;
    console.log('📦 Products found:', products);

  } catch (error) {
    console.error('❌ Error during direct database test:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

testDirectDb()
  .then(() => {
    console.log('\n🏁 Test completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Unhandled error in test:', error);
    process.exit(1);
  });
