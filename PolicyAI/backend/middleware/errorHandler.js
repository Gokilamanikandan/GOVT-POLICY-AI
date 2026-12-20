/**
 * Centralized error handler. Any `next(err)` call from a controller lands here.
 */
function errorHandler(err, req, res, next) {
  console.error('[PolicyAI] Error:', err.message);

  if (err.message && err.message.includes('Only PDF files are allowed')) {
    return res.status(400).json({ error: err.message });
  }
  if (err.message && err.message.includes('API_KEY is not set')) {
    return res.status(500).json({ error: 'Server is missing an AI API key. Check backend/.env.' });
  }
  if (err.message && err.message.includes('AI response was not valid JSON')) {
    return res.status(502).json({ error: 'The AI returned an unexpected response. Please try again.' });
  }

  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
}

module.exports = errorHandler;
