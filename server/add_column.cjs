
require('dotenv').config();
const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function main() {
  try {
    await client.connect();
    console.log("Connected to DB");
    await client.query('ALTER TABLE clients ADD COLUMN IF NOT EXISTS lead_created_at timestamp');
    console.log("Column added successfully");
    await client.end();
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

main();
