const express = require('express');
const { summarizePolicy } = require('../controllers/summarizeController');
const router = express.Router();

// POST /summarize  { policyId }
router.post('/', summarizePolicy);

module.exports = router;
