import { db } from '../src/lib/db';
import { products, articles } from '../src/lib/db/schema';
import { count } from 'drizzle-orm';
import 'dotenv/config';

async function getCounts() {
  console.log('Connecting to the database to get counts...');
  try {
    const productCountResult = await db.select({ value: count() }).from(products);
    const articleCountResult = await db.select({ value: count() }).from(articles);

    const productCount = productCountResult[0].value;
    const articleCount = articleCountResult[0].value;

    console.log('--- Database Status Report: Data ---');
    console.log(`Total products in database: ${productCount}`);
    console.log(`Total articles in database: ${articleCount}`);
    console.log('--------------------------------------');

  } catch (error) {
    console.error('Error executing database query:', error);
    if (error instanceof Error && 'code' in error && error.code === 'ECONNRESET') {
        console.log('\nEncountered a network connectivity error (ECONNRESET). Please check your database connection string in .env.local and ensure the database is accessible.');
    }
  } finally {
    // Ensure the script exits, as the database connection might keep it running.
    process.exit(0);
  }
}

getCounts();
