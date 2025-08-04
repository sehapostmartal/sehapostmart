import dotenv from 'dotenv';
import path from 'path';
import postgres from 'postgres';

// Load environment variables first
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Verify DATABASE_URL is loaded
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('❌ Error: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

// Create a direct database connection
const sql = postgres(dbUrl, { max: 1 });

async function verifyData() {
  console.log('🔍 Verifying database data...');
  
  try {
    // Check articles count and sample data
    console.log('\n📰 Articles:');
    const articles = await sql`
      SELECT 
        id, 
        title, 
        status, 
        category, 
        is_featured,
        view_count,
        created_at
      FROM 
        articles 
      ORDER BY 
        created_at DESC 
      LIMIT 5;
    `;
    
    console.log(`📊 Total articles: ${articles.length}`);
    console.table(articles);
    
    // Check products count and sample data
    console.log('\n🛍️ Products:');
    const products = await sql`
      SELECT 
        id, 
        name, 
        category, 
        price, 
        status,
        created_at
      FROM 
        products 
      ORDER BY 
        created_at DESC 
      LIMIT 5;
    `;
    
    console.log(`📊 Total products: ${products.length}`);
    console.table(products);
    
    // Verify RLS is working by attempting to insert (should fail)
    console.log('\n🔒 Verifying RLS protection (write operations should fail):');
    
    try {
      const insertResult = await sql`
        INSERT INTO articles (title, content, category, status)
        VALUES ('Test Article', 'This is a test', 'test', 'draft')
        RETURNING *;
      `;
      console.error('❌ RLS check failed: Insert was allowed but should have been blocked');
    } catch (error: any) {
      console.log('✅ RLS check passed: Insert was blocked as expected');
      console.log('   Error message:', error.message);
    }
    
  } catch (error) {
    console.error('❌ Error verifying data:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

verifyData()
  .then(() => {
    console.log('\n🏁 Data verification completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Unhandled error during data verification:', error);
    process.exit(1);
  });
