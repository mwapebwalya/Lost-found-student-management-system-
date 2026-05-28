const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getStats } = require('../controllers/adminController');
const { getOverview, getCategoryStats, getMonthlyStats } = require('../controllers/adminController');

const { generateQRCode, notifyMatch } = require('../controllers/extraController');

router.get('/stats', auth, getStats);
router.get('/stats/overview', auth, getOverview);
router.get('/stats/categories', auth, getCategoryStats);
router.get('/stats/monthly', auth, getMonthlyStats);
router.get('/qrcode/:id', auth, generateQRCode);
router.post('/notify', auth, notifyMatch);

module.exports = router;
