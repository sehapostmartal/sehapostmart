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

// Assert that dbUrl is a string after the check
const databaseUrl: string = dbUrl;

async function testRLSPolicies() {
  console.log('🚀 Testing RLS policies...');
  console.log(`🔗 Using database URL: ${databaseUrl.substring(0, 20)}...`);

  const sql = postgres(databaseUrl, { max: 1 });

  try {
    // Test reading from articles (should succeed)
    console.log('\n📰 Testing read access to articles table...');
    const articles = await sql`SELECT * FROM articles LIMIT 1;`;
    console.log('✅ Read from articles table succeeded');
    console.log('Sample article:', articles[0]?.title || 'No articles found');

    // Test reading from products (should succeed)
    console.log('\n🛍️ Testing read access to products table...');
    const products = await sql`SELECT * FROM products LIMIT 1;`;
    console.log('✅ Read from products table succeeded');
    console.log('Sample product:', products[0]?.name || 'No products found');

    // Test inserting into articles (should fail)
    console.log('\n✍️ Testing write access to articles table...');
    try {
      await sql`
        INSERT INTO articles (title, content, category, status, is_featured, view_count)
        VALUES ('Test Article', 'This is a test article', 'test', 'draft', false, 0)
        RETURNING *;
      `;
      console.error('❌ Write to articles table was allowed (this should have failed)');
    } catch (error: any) {
      console.log('✅ Write to articles table was blocked by RLS (expected)');
      console.log('   Error message:', error.message);
    }

    // Test inserting into products (should fail)
    console.log('\n🛒 Testing write access to products table...');
    try {
      await sql`
        INSERT INTO products (name, description, price, category, status)
        VALUES ('Test Product', 'This is a test product', '10.00', 'test', 'draft')
        RETURNING *;
      `;
      console.error('❌ Write to products table was allowed (this should have failed)');
    } catch (error: any) {
      console.log('✅ Write to products table was blocked by RLS (expected)');
      console.log('   Error message:', error.message);
    }

  } catch (error) {
    console.error('❌ Error during RLS test:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

testRLSPolicies()
  .then(() => {
    console.log('\n🏁 RLS test completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Unhandled error in RLS test:', error);
    process.exit(1);
  });
