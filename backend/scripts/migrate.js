require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

async function applySqlFile(filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  const statements = sql
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);
  for (const stmt of statements) {
    await pool.query(stmt);
  }
}

async function migrate() {
  try {
    // ensure migrations table
    await pool.query("CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");

    const appliedRes = await pool.query('SELECT name FROM migrations');
    const applied = new Set(appliedRes.rows.map(r => r.name));

    // apply init.sql as a baseline migration if not applied
    const initName = 'init.sql';
    const initPath = path.join(__dirname, '..', 'db', 'init.sql');
    if (!applied.has(initName) && fs.existsSync(initPath)) {
      console.log('Applying', initName);
      await applySqlFile(initPath);
      await pool.query('INSERT INTO migrations(name) VALUES($1) ON CONFLICT DO NOTHING', [initName]);
    }

    // apply files in db/migrations
    const migrationsDir = path.join(__dirname, '..', 'db', 'migrations');
    if (fs.existsSync(migrationsDir)) {
      const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith('.sql')).sort();
      for (const file of files) {
        if (applied.has(file)) continue;
        const p = path.join(migrationsDir, file);
        console.log('Applying migration:', file);
        await applySqlFile(p);
        await pool.query('INSERT INTO migrations(name) VALUES($1) ON CONFLICT DO NOTHING', [file]);
      }
    }

    console.log('Migrations complete');
  } catch (err) {
    console.error('Migration error:', err);
    throw err;
  }
}

if (require.main === module) {
  migrate()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

module.exports = migrate;
