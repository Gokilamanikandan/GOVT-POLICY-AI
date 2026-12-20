const express = require('express');
const { chatWithPolicy } = require('../controllers/chatController');
const router = express.Router();

// POST /chat  { policyId, message }
router.post('/', chatWithPolicy);

module.exports = router;
