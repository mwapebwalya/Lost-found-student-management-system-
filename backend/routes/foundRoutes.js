const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const {
  createFound,
  getFoundItems,
  getFoundItemById,
  updateFoundItem,
  deleteFoundItem,
} = require('../controllers/foundController');

router.get('/', getFoundItems);
router.get('/:id', getFoundItemById);
router.post('/', auth, upload.single('image'), createFound);
router.put('/:id', auth, upload.single('image'), updateFoundItem);
router.delete('/:id', auth, deleteFoundItem);

module.exports = router;
