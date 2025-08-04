import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
import postgres from 'postgres';

async function testDatabaseConnection() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error('🔴 Error: DATABASE_URL is not defined in your .env.local file.');
    return;
  }

  console.log('🔵 Attempting to connect to the database...');
  console.log(`   (Using URL ending with: ...${connectionString.slice(-30)})`);

  try {
    const sql = postgres(connectionString, {
      onnotice: () => {}, // Suppress notices
      max: 1, // Only need a single connection
    });

    console.log('🟢 Connection object created. Executing a simple query...');

    const result = await sql`SELECT COUNT(*) FROM articles;`;

    console.log('✅ Success! Connected to the database and ran a query.');
    console.log(`   Number of articles in the database: ${result[0].count}`);

    await sql.end(); // Close the connection

  } catch (error) {
    console.error('🔴🔴🔴 FATAL ERROR: Failed to connect or execute query. 🔴🔴🔴');
    console.error(error);
  }
}

testDatabaseConnection();
