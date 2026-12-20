/**
 * aiService.js
 * A single abstraction layer over the AI provider (Gemini by default, OpenAI as fallback).
 * All controllers call the functions exported here instead of talking to the AI API directly.
 */
const fetch = require('node-fetch');

const PROVIDER = (process.env.AI_PROVIDER || 'gemini').toLowerCase();

/**
 * Low level call: sends a single prompt to the configured AI provider and returns raw text.
 */
async function callAI(prompt, { json = false } = {}) {
  if (PROVIDER === 'openai') {
    return callOpenAI(prompt, json);
  }
  return callGemini(prompt, json);
}

async function callGemini(prompt, json) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set in .env');
  const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.3,
      ...(json ? { responseMimeType: 'application/json' } : {})
    }
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text).join('\n') || '';
  return text;
}

async function callOpenAI(prompt, json) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OPENAI_API_KEY is not set in .env');
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';

  const body = {
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    ...(json ? { response_format: { type: 'json_object' } } : {})
  };

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${errText}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content || '';
}

/** Extracts a JSON object from a model response, tolerating ```json fences or stray text. */
function parseJSONSafe(text) {
  const cleaned = text.replace(/```json/gi, '').replace(/```/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try { return JSON.parse(match[0]); } catch (_) { /* fall through */ }
    }
    throw new Error('AI response was not valid JSON: ' + text.slice(0, 300));
  }
}

module.exports = { callAI, parseJSONSafe, PROVIDER };
