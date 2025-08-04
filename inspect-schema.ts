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

interface TableColumn extends Record<string, unknown> {
  table_name: string;
  column_name: string;
  data_type: string;
  is_nullable: string;
  column_default: string | null;
  [key: string]: unknown; // Allow any string key with unknown value type
}

interface RequiredColumns {
  [key: string]: string[];
}

async function inspectSchema() {
  try {
    console.log('🔍 Inspecting database schema...');
    
    // Get table structure
    const result = await sql<TableColumn[]>`
      SELECT 
        table_name as "table_name",
        column_name as "column_name",
        data_type as "data_type",
        is_nullable as "is_nullable",
        column_default as "column_default"
      FROM 
        information_schema.columns 
      WHERE 
        table_schema = 'public'
        AND table_name IN ('products', 'articles')
      ORDER BY 
        table_name, 
        ordinal_position;
    `;

    const tableInfo = result;
    
    console.log('\n📋 Database Schema:');
    console.table(tableInfo);
    
    // Check for required columns
    const requiredColumns: RequiredColumns = {
      products: ['id', 'name', 'description', 'price', 'category', 'status', 'created_at'],
      articles: ['id', 'title', 'content', 'category', 'status', 'is_featured', 'view_count', 'created_at']
    };
    
    const tables = Array.from(new Set(tableInfo.map((row: TableColumn) => row.table_name)));
    
    console.log('\n🔍 Checking required columns:');
    for (const table of tables) {
      const columns = tableInfo
        .filter(row => row.table_name === table)
        .map(row => row.column_name);
      
      const required = requiredColumns[table] || [];
      const missing = required.filter(col => !columns.includes(col));
      
      console.log(`\n${table.toUpperCase()} table:`);
      console.log(`- Has columns: ${columns.join(', ')}`);
      
      if (missing.length > 0) {
        console.warn(`⚠️  Missing required columns: ${missing.join(', ')}`);
      } else {
        console.log('✅ All required columns are present');
      }
    }
    
  } catch (error) {
    console.error('❌ Error inspecting schema:');
    console.error(error);
  }
}

inspectSchema().then(() => {
  console.log('\n🏁 Schema inspection completed');
  process.exit(0);
}).catch(console.error);
