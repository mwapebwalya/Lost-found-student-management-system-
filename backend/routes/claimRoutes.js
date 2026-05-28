const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { createClaim, getClaims, updateClaim } = require('../controllers/claimController');

router.post('/', auth, upload.single('evidence_image'), createClaim);
router.get('/', auth, getClaims);
router.put('/:id', auth, updateClaim);

module.exports = router;
