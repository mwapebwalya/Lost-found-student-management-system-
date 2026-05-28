require('dotenv').config();
const { Client } = require('pg');

async function ensureDb() {
  const envDbUrl = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/lostfounddb';
  // derive admin URL pointing to 'postgres' database
  const adminUrl = process.env.DATABASE_ADMIN_URL || envDbUrl.replace(/\/[^\/]+$/, '/postgres');
  const dbName = envDbUrl.split('/').pop();

  const client = new Client({ connectionString: adminUrl });
  try {
    await client.connect();
    const res = await client.query('SELECT 1 FROM pg_database WHERE datname=$1', [dbName]);
    if (res.rowCount === 0) {
      console.log('Creating database', dbName);
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log('Database created:', dbName);
    } else {
      console.log('Database already exists:', dbName);
    }
    await client.end();
  } catch (err) {
    console.error('Error ensuring database:', err.message || err);
    process.exit(1);
  }
}

ensureDb();
