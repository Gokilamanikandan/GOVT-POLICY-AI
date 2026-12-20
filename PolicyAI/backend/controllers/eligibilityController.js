const { getPolicy } = require('../services/pdfService');
const { callAI, parseJSONSafe } = require('../services/aiService');

function buildEligibilityPrompt(policyText, userDetails) {
  return `You are PolicyAI. Based ONLY on the POLICY TEXT below, assess whether a citizen with the given details is likely eligible for this scheme.

POLICY TEXT:
"""
${policyText.slice(0, 15000)}
"""

CITIZEN DETAILS (self-reported):
${JSON.stringify(userDetails, null, 2)}

Respond with ONLY a valid JSON object (no markdown fences) with exactly these keys:
{
  "eligible": "Yes" | "No" | "Possibly / Needs more info",
  "reasoning": "2-4 simple sentences explaining why, referencing the specific eligibility criteria from the document",
  "missingCriteria": ["any eligibility conditions from the document that the given details don't cover, so the citizen can double check"],
  "nextSteps": ["short, practical bullet points on what the citizen should do next"]
}

This is an informational estimate only, not an official determination - phrase reasoning accordingly.`;
}

/**
 * POST /eligibility
 * Body: { policyId, userDetails: { age, income, occupation, state, ...anything relevant } }
 * Uses the AI to reason over the policy's eligibility criteria against the citizen's details.
 */
async function checkEligibility(req, res, next) {
  try {
    const { policyId, userDetails } = req.body;
    if (!policyId || !userDetails || typeof userDetails !== 'object') {
      return res.status(400).json({ error: 'policyId and userDetails (object) are required' });
    }

    const policy = getPolicy(policyId);
    if (!policy) return res.status(404).json({ error: 'Policy not found. Upload it first via /upload.' });

    const prompt = buildEligibilityPrompt(policy.text, userDetails);
    const raw = await callAI(prompt, { json: true });
    const result = parseJSONSafe(raw);

    res.json({ policyId, ...result });
  } catch (err) {
    next(err);
  }
}

module.exports = { checkEligibility };
