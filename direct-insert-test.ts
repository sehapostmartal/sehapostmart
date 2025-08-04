import dotenv from 'dotenv';
import path from 'path';
import postgres from 'postgres';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function testDirectInsert() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('❌ Error: DATABASE_URL is not defined in your .env.local file.');
    return;
  }

  console.log('🔵 Attempting to connect to the database...');
  
  const sql = postgres(connectionString, {
    onnotice: () => {},
    max: 1,
  });

  try {
    // Test direct insertion
    console.log('🔄 Testing direct insertion...');
    
    // Insert a test product
    const productResult = await sql`
      INSERT INTO products (
        name, 
        description, 
        price, 
        category, 
        image_url, 
        status, 
        benefits, 
        usage_instructions
      ) VALUES (
        'منتج تجريبي مباشر',
        'هذا اختبار إدراج مباشر',
        '50',
        'اختبار',
        '/test.jpg',
        'active',
        'فوائد تجريبية',
        'طريقة استخدام تجريبية'
      ) RETURNING *;
    `;
    
    console.log('✅ Product inserted successfully:', productResult[0]);
    
    // Verify insertion
    const verifyProduct = await sql`SELECT * FROM products WHERE name = 'منتج تجريبي مباشر'`;
    console.log('🔍 Verification - Found products:', verifyProduct);
    
  } catch (error) {
    console.error('❌ Error during direct insertion test:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

testDirectInsert().catch(console.error);
