const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const {
  createLost,
  getLostItems,
  getLostItemById,
  updateLostItem,
  deleteLostItem,
} = require('../controllers/lostController');

router.get('/', getLostItems);
router.get('/:id', getLostItemById);
router.post('/', auth, upload.single('image'), createLost);
router.put('/:id', auth, upload.single('image'), updateLostItem);
router.delete('/:id', auth, deleteLostItem);

module.exports = router;
