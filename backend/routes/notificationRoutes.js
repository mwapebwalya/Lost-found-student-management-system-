const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getNotifications, getUnreadCount, markRead } = require('../controllers/notificationsController');

router.get('/', auth, getNotifications);
router.get('/unread/count', auth, getUnreadCount);
router.put('/:id/read', auth, markRead);

module.exports = router;
