require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const runMigrations = require('./scripts/migrate');

const authRoutes = require('./routes/authRoutes');
const lostRoutes = require('./routes/lostRoutes');
const foundRoutes = require('./routes/foundRoutes');
const claimRoutes = require('./routes/claimRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/lost', lostRoutes);
app.use('/api/found', foundRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/notifications', notificationRoutes);

const PORT = process.env.PORT || 5000;
 // Run migrations then start server
 (async () => {
	 try {
		 await runMigrations();
	 } catch (err) {
		 console.error('Migrations failed:', err);
		 // continue to start server even if migrations fail in case of transient DB issues
	 }
	 app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 })();
