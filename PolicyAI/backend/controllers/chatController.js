const { getPolicy, savePolicy } = require('../services/pdfService');
const { callAI } = require('../services/aiService');

function buildChatPrompt(policyText, chatHistory, question) {
  const historyBlock = chatHistory
    .slice(-6) // keep the prompt small: last 6 turns
    .map(turn => `${turn.role === 'user' ? 'Citizen' : 'PolicyAI'}: ${turn.content}`)
    .join('\n');

  return `You are PolicyAI, a friendly assistant that answers citizens' questions about ONE specific government policy document, using simple, plain language.

Only answer using the information in the POLICY TEXT. If the answer isn't in the document, say so honestly and suggest the citizen contact the relevant government office - do not make anything up.

POLICY TEXT:
"""
${policyText.slice(0, 15000)}
"""

CONVERSATION SO FAR:
${historyBlock || '(no previous messages)'}

Citizen's new question: ${question}

Respond with a short, clear, friendly answer (a few sentences, plain language, no legal jargon). Respond with plain text only, not JSON.`;
}

/**
 * POST /chat
 * Body: { policyId, message }
 * Answers a citizen's question grounded in the uploaded policy text.
 */
async function chatWithPolicy(req, res, next) {
  try {
    const { policyId, message } = req.body;
    if (!policyId || !message) {
      return res.status(400).json({ error: 'policyId and message are required' });
    }

    const policy = getPolicy(policyId);
    if (!policy) return res.status(404).json({ error: 'Policy not found. Upload it first via /upload.' });

    const chatHistory = policy.chatHistory || [];
    const prompt = buildChatPrompt(policy.text, chatHistory, message);
    const answer = await callAI(prompt, { json: false });

    const updatedHistory = [
      ...chatHistory,
      { role: 'user', content: message },
      { role: 'assistant', content: answer }
    ];
    savePolicy(policyId, { chatHistory: updatedHistory });

    res.json({ policyId, answer, chatHistory: updatedHistory });
  } catch (err) {
    next(err);
  }
}

module.exports = { chatWithPolicy };
