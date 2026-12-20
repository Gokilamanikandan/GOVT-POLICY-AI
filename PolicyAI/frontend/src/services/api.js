import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: API_BASE_URL });

// Uploads a PDF file. Returns { policyId, fileName, numPages, preview }
export async function uploadPolicyPDF(file, onUploadProgress) {
  const formData = new FormData();
  formData.append('policyFile', file);
  const res = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress
  });
  return res.data;
}

// Generates the structured summary for a policyId.
export async function summarizePolicy(policyId) {
  const res = await api.post('/summarize', { policyId });
  return res.data;
}

// Sends a chat message about a policy, returns { answer, chatHistory }
export async function sendChatMessage(policyId, message) {
  const res = await api.post('/chat', { policyId, message });
  return res.data;
}

// Translates the summary into the given language code ('en' | 'ta' | 'hi')
export async function translateSummary(policyId, language) {
  const res = await api.post('/translate', { policyId, language });
  return res.data;
}

// Checks eligibility given a userDetails object
export async function checkEligibility(policyId, userDetails) {
  const res = await api.post('/eligibility', { policyId, userDetails });
  return res.data;
}

export function getErrorMessage(err) {
  return err?.response?.data?.error || err?.message || 'Something went wrong. Please try again.';
}

export default api;
