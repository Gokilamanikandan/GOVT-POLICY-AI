const express = require('express');
const { checkEligibility } = require('../controllers/eligibilityController');
const router = express.Router();

// POST /eligibility  { policyId, userDetails }
router.post('/', checkEligibility);

module.exports = router;
