require('dotenv').config();
const axios = require('axios');
const pool = require('../config/db');

const base = process.env.SERVER_URL || 'http://localhost:5000';
const api = axios.create({ baseURL: `${base}/api` });

async function run() {
  try {
    const rand = Date.now();
    const email = `smoke${rand}@example.com`;
    const password = 'Password123!';
    const fullname = `Smoke Test ${rand}`;

    console.log('Registering user...');
    await api.post('/auth/register', { fullname, email, password });

    // Promote to admin so we can exercise admin stats endpoints
    await pool.query('UPDATE users SET role=$1 WHERE email=$2', ['admin', email]);

    console.log('Logging in...');
    const login = await api.post('/auth/login', { email, password });
    const token = login.data.token;
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    console.log('Creating a lost item...');
    await api.post('/lost', { item_name: 'Test Phone', category: 'Phone', description: 'Smoke test', location_lost: 'Library', date_lost: '2024-01-01' });

    console.log('Creating a found item...');
    await api.post('/found', { item_name: 'Wallet', category: 'Wallet', description: 'Found in cafeteria', location_found: 'Cafeteria', date_found: '2024-01-02' });

    console.log('Fetching lists...');
    const lost = await api.get('/lost');
    const found = await api.get('/found');
    console.log('Lost count:', lost.data.length, 'Found count:', found.data.length);

    console.log('Fetching admin stats...');
    const ov = await api.get('/admin/stats/overview');
    const cats = await api.get('/admin/stats/categories');
    const mon = await api.get('/admin/stats/monthly');
    console.log('Overview:', ov.data);
    console.log('Categories (sample):', { lost: cats.data.lost.slice(0,5), found: cats.data.found.slice(0,5) });
    console.log('Monthly (sample):', mon.data.slice(0,6));

    console.log('Smoke tests completed successfully');
  } catch (err) {
    console.error('Smoke test failed:', err.response?.data || err.message);
    process.exit(1);
  }
}

run();
