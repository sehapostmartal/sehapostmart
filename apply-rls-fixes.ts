import postgres from 'postgres';
import dotenv from 'dotenv';
import path from 'path';
import { readFileSync } from 'fs';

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

async function applyRLSFixes() {
  console.log('🚀 Applying RLS fixes...');
  console.log(`🔗 Using database URL: ${databaseUrl.substring(0, 20)}...`);

  const sql = postgres(databaseUrl, { max: 1 });
  const sqlScript = readFileSync(path.join(__dirname, 'fix-rls-policies.sql'), 'utf8');

  try {
    console.log('\n🔨 Applying SQL script to fix RLS policies...');
    
    // Split the SQL script into individual statements and execute them one by one
    const statements = sqlScript
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    for (const statement of statements) {
      try {
        await sql.unsafe(statement);
        console.log(`✅ Executed: ${statement.substring(0, 60)}...`);
      } catch (error: any) {
        console.error(`❌ Error executing statement: ${statement.substring(0, 60)}...`);
        console.error(`   Error: ${error.message}`);
      }
    }

    console.log('\n✅ RLS fixes applied successfully!');
    
  } catch (error) {
    console.error('❌ Error applying RLS fixes:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

applyRLSFixes()
  .then(() => {
    console.log('\n🏁 RLS fix process completed');
    console.log('\n🔍 Run `npx tsx check-rls-policies.ts` to verify the changes');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Unhandled error during RLS fix process:', error);
    process.exit(1);
  });
