const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { extractTextFromPDF, savePolicy } = require('../services/pdfService');

/**
 * POST /upload
 * Accepts a PDF (multipart/form-data, field name "policyFile"), extracts its text,
 * stores it against a new policyId, and returns that id + a text preview.
 */
async function uploadPolicy(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded. Attach a PDF under field name "policyFile".' });
    }

    const filePath = path.resolve(req.file.path);
    const { text, numPages } = await extractTextFromPDF(filePath);

    if (!text || text.length < 20) {
      return res.status(422).json({ error: 'Could not extract readable text from this PDF. It may be a scanned image.' });
    }

    const policyId = uuidv4();
    savePolicy(policyId, {
      originalName: req.file.originalname,
      filePath,
      text,
      numPages,
      chatHistory: []
    });

    res.status(201).json({
      policyId,
      fileName: req.file.originalname,
      numPages,
      preview: text.slice(0, 400)
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { uploadPolicy };
