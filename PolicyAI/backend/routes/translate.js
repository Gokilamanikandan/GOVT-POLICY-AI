const express = require('express');
const { translateSummary } = require('../controllers/translateController');
const router = express.Router();

// POST /translate  { policyId, language }
router.post('/', translateSummary);

module.exports = router;
