const { getPolicy } = require('../services/pdfService');
const { callAI, parseJSONSafe } = require('../services/aiService');

const SUPPORTED_LANGUAGES = {
  en: 'English',
  ta: 'Tamil',
  hi: 'Hindi'
};

function buildTranslatePrompt(summary, languageName) {
  return `Translate the following JSON object's text VALUES into ${languageName}. Keep the JSON keys and structure exactly the same, and keep it valid JSON with no markdown fences. Keep the tone simple and easy for an average citizen to understand.

JSON TO TRANSLATE:
${JSON.stringify(summary, null, 2)}`;
}

/**
 * POST /translate
 * Body: { policyId, language }  -- language is one of "en" | "ta" | "hi"
 * Translates the previously generated summary into the requested language.
 */
async function translateSummary(req, res, next) {
  try {
    const { policyId, language } = req.body;
    if (!policyId || !language) {
      return res.status(400).json({ error: 'policyId and language are required' });
    }
    const languageName = SUPPORTED_LANGUAGES[language];
    if (!languageName) {
      return res.status(400).json({ error: `Unsupported language "${language}". Supported: ${Object.keys(SUPPORTED_LANGUAGES).join(', ')}` });
    }

    const policy = getPolicy(policyId);
    if (!policy) return res.status(404).json({ error: 'Policy not found. Upload it first via /upload.' });
    if (!policy.summary) return res.status(400).json({ error: 'Summarize the policy first via /summarize.' });

    if (language === 'en') {
      return res.json({ policyId, language, translatedSummary: policy.summary });
    }

    const prompt = buildTranslatePrompt(policy.summary, languageName);
    const raw = await callAI(prompt, { json: true });
    const translatedSummary = parseJSONSafe(raw);

    res.json({ policyId, language, translatedSummary });
  } catch (err) {
    next(err);
  }
}

module.exports = { translateSummary, SUPPORTED_LANGUAGES };
