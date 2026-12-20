/**
 * pdfService.js
 * Handles extracting raw text from an uploaded PDF file.
 */
const fs = require('fs');
const pdfParse = require('pdf-parse');

/**
 * Reads a PDF file from disk and returns its extracted text.
 * @param {string} filePath - absolute path to the PDF on disk
 * @returns {Promise<{ text: string, numPages: number }>}
 */
async function extractTextFromPDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);

  // Collapse excessive whitespace so prompts stay compact
  const cleanedText = data.text
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { text: cleanedText, numPages: data.numpages };
}

// In-memory store mapping policyId -> extracted text + summary.
// Fine for an MVP/hackathon demo; swap for MongoDB for persistence across restarts.
const policyStore = new Map();

function savePolicy(policyId, data) {
  policyStore.set(policyId, { ...(policyStore.get(policyId) || {}), ...data });
}

function getPolicy(policyId) {
  return policyStore.get(policyId);
}

module.exports = { extractTextFromPDF, savePolicy, getPolicy };
