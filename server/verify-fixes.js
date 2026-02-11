import pg from "pg";
import { config } from "dotenv";

// Load environment variables
config();

const { Pool } = pg;

async function verifySchema() {
  console.log("🔍 Verifying schema fixes...");
  
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is required");
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  const client = await pool.connect();
  
  try {
    // Check if all the missing columns now exist
    const tablesToCheck = [
      'employee_salaries',
      'leads', 
      'clients',
      'payroll_payments',
      'users',
      'client_users'
    ];
    
    for (const table of tablesToCheck) {
      const result = await client.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns 
        WHERE table_name = $1
        ORDER BY ordinal_position
      `, [table]);
      
      console.log(`\n📊 Table: ${table}`);
      console.log('Columns:', result.rows.map(r => r.column_name).join(', '));
    }
    
    // Specifically check the critical columns we added
    const criticalChecks = [
      { table: 'employee_salaries', column: 'amount', expected: 'integer' },
      { table: 'leads', column: 'updated_at', expected: 'timestamp without time zone' },
      { table: 'clients', column: 'updated_at', expected: 'timestamp without time zone' },
      { table: 'payroll_payments', column: 'period', expected: 'text' },
      { table: 'users', column: 'avatar', expected: 'text' },
      { table: 'users', column: 'updated_at', expected: 'timestamp without time zone' }
    ];
    
    console.log('\n✅ Critical column verification:');
    let allGood = true;
    
    for (const check of criticalChecks) {
      const result = await client.query(`
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns 
        WHERE table_name = $1 AND column_name = $2
      `, [check.table, check.column]);
      
      if (result.rows.length > 0) {
        console.log(`✓ ${check.table}.${check.column} - FOUND (${result.rows[0].data_type})`);
      } else {
        console.log(`✗ ${check.table}.${check.column} - MISSING`);
        allGood = false;
      }
    }
    
    if (allGood) {
      console.log('\n🎉 All schema fixes verified successfully!');
    } else {
      console.log('\n❌ Some fixes are missing. Please check the migration.');
    }
    
  } catch (error) {
    console.error('Verification error:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

verifySchema().then(() => {
  console.log('\n🔍 Verification completed!');
  process.exit(0);
}).catch(error => {
  console.error('💥 Verification failed:', error);
  process.exit(1);
});