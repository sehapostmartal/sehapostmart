import dotenv from 'dotenv';
import path from 'path';
import postgres from 'postgres';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

console.log('🔍 Testing database connection...');
console.log(`📊 Database URL: ${process.env.DATABASE_URL ? '✅ Found' : '❌ Not found'}`);

if (!process.env.DATABASE_URL) {
  console.error('❌ Error: DATABASE_URL is not defined in .env.local');
  process.exit(1);
}

async function testConnection() {
  const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
  
  try {
    // Test connection
    const result = await sql`SELECT 1 as test`;
    console.log('✅ Database connection test passed:', result[0]);
    
    // Test basic query
    const tables = await sql`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public';
    `;
    
    console.log('\n📋 Database tables:');
    console.table(tables);
    
    if (tables.length === 0) {
      console.warn('⚠️  No tables found in the database.');
    }
    
  } catch (error) {
    console.error('❌ Database connection test failed:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

testConnection().catch(console.error);
