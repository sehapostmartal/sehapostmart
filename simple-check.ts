import dotenv from 'dotenv';
import path from 'path';
import postgres from 'postgres';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

console.log('🔍 Loaded DATABASE_URL:', process.env.DATABASE_URL ? '✅ Found' : '❌ Not found');

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error('❌ Error: DATABASE_URL is not defined in .env.local');
    console.log('💡 Make sure your .env.local file exists and contains DATABASE_URL');
    process.exit(1);
  }

  const sql = postgres(connectionString, { max: 1 });

  try {
    console.log('🔍 Checking database tables...');
    
    // Check products
    const products = await sql`SELECT id, name, status, price, category FROM products`;
    console.log(`\n📦 Products (${products.length}):`);
    console.table(products);

    // Check articles
    const articles = await sql`SELECT id, title, status, is_featured as "isFeatured", view_count as "viewCount" FROM articles`;
    console.log(`\n📰 Articles (${articles.length}):`);
    console.table(articles);

  } catch (error) {
    console.error('❌ Error checking database:', error);
  } finally {
    await sql.end();
    console.log('\n👋 Connection closed.');
  }
}

main().catch(console.error);
