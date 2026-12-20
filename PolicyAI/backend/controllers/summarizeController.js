const { getPolicy, savePolicy } = require('../services/pdfService');
const { callAI, parseJSONSafe } = require('../services/aiService');

function buildSummaryPrompt(policyText) {
  return `You are PolicyAI, an assistant that explains government policy documents to ordinary citizens in plain, simple language.

Read the POLICY TEXT below and respond with ONLY a valid JSON object (no markdown fences, no extra commentary) with exactly these keys:
{
  "title": "short policy title",
  "purpose": "2-3 simple sentences on why this policy/scheme exists",
  "eligibility": ["short bullet points describing who can apply"],
  "benefits": ["short bullet points describing what applicants receive"],
  "requiredDocuments": ["short bullet list of documents needed"],
  "importantDates": ["any deadlines / dates mentioned, or an empty array if none are found"],
  "keyTerms": [{ "term": "technical word", "explanation": "one simple sentence explaining it" }],
  "simpleSummary": "a short (150-250 word) plain-language summary a 12-year-old could understand"
}

Rules:
- Use simple everyday words, avoid legal jargon.
- If information for a field truly isn't in the text, use an empty array or the string "Not specified in the document".
- Keep bullet points short (under 20 words each).

POLICY TEXT:
"""
${policyText.slice(0, 15000)}
"""`;
}

/**
 * POST /summarize
 * Body: { policyId }
 * Generates a structured, plain-language summary of the previously uploaded policy.
 */
async function summarizePolicy(req, res, next) {
  try {
    const { policyId } = req.body;
    if (!policyId) return res.status(400).json({ error: 'policyId is required' });

    const policy = getPolicy(policyId);
    if (!policy) return res.status(404).json({ error: 'Policy not found. Upload it first via /upload.' });

    const prompt = buildSummaryPrompt(policy.text);
    const raw = await callAI(prompt, { json: true });
    const summary = parseJSONSafe(raw);

    savePolicy(policyId, { summary });

    res.json({ policyId, summary });
  } catch (err) {
    next(err);
  }
}

module.exports = { summarizePolicy };
