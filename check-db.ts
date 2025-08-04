import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './src/lib/db/schema';

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not defined');
  }

  const client = postgres(connectionString, { max: 1 });
  const db = drizzle(client, { schema });

  try {
    console.log('🔍 Checking database tables...');
    
    // Check products
    const products = await db.query.products.findMany();
    console.log(`\n📦 Products (${products.length}):`);
    console.table(products.map(p => ({
      id: p.id,
      name: p.name,
      status: p.status,
      price: p.price,
      category: p.category
    })));

    // Check articles
    const articles = await db.query.articles.findMany();
    console.log(`\n📰 Articles (${articles.length}):`);
    console.table(articles.map(a => ({
      id: a.id,
      title: a.title,
      status: a.status,
      isFeatured: a.isFeatured,
      viewCount: a.viewCount
    })));

  } catch (error) {
    console.error('❌ Error checking database:', error);
  } finally {
    await client.end();
    console.log('\n👋 Connection closed.');
  }
}

main();
