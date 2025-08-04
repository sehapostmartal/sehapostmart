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

async function checkRLSPolicies() {
  console.log('🔍 Checking RLS policies...');
  console.log(`🔗 Using database URL: ${databaseUrl.substring(0, 20)}...`);

  const sql = postgres(databaseUrl, { max: 1 });

  try {
    // Check if RLS is enabled on tables
    console.log('\n📋 Checking RLS status on tables:');
    const rlsStatus = await sql`
      SELECT 
        tablename as "table_name",
        rowsecurity as "rls_enabled"
      FROM 
        pg_tables
      WHERE 
        schemaname = 'public'
        AND tablename IN ('articles', 'products');
    `;
    console.table(rlsStatus);

    // Check existing policies
    console.log('\n🔒 Checking existing policies:');
    const policies = await sql`
      SELECT 
        tablename as "table_name",
        policyname as "policy_name",
        cmd as "command",
        qual as "using_condition",
        with_check as "with_check_condition"
      FROM 
        pg_policies
      WHERE 
        schemaname = 'public'
        AND tablename IN ('articles', 'products');
    `;
    console.table(policies);

    // Check role permissions
    console.log('\n👥 Checking role permissions:');
    const roles = await sql`
      SELECT 
        grantee as "role",
        table_schema as "schema",
        table_name,
        privilege_type
      FROM 
        information_schema.role_table_grants
      WHERE 
        table_schema = 'public'
        AND table_name IN ('articles', 'products');
    `;
    console.table(roles);

  } catch (error) {
    console.error('❌ Error checking RLS configuration:');
    console.error(error);
  } finally {
    await sql.end();
  }
}

// Check RLS configuration when this file is run directly
if (require.main === module) {
  checkRLSPolicies()
    .then(() => process.exit(0))
    .catch((error: Error) => {
      console.error('❌ Error checking RLS configuration:', error);
      process.exit(1);
    });
}
