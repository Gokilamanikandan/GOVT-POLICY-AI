import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UploadBox from '../components/UploadBox.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { uploadPolicyPDF, summarizePolicy, getErrorMessage } from '../services/api.js';
import { usePolicy } from '../context/PolicyContext.jsx';

const STEPS = {
  IDLE: 'idle',
  UPLOADING: 'uploading',
  SUMMARIZING: 'summarizing',
  ERROR: 'error'
};

export default function UploadPage() {
  const navigate = useNavigate();
  const { setPolicyId, setFileName, setSummary, resetPolicy } = usePolicy();
  const [step, setStep] = useState(STEPS.IDLE);
  const [error, setError] = useState('');

  const handleFileSelected = async (file) => {
    resetPolicy();
    setError('');
    setStep(STEPS.UPLOADING);
    try {
      const uploadRes = await uploadPolicyPDF(file);
      setPolicyId(uploadRes.policyId);
      setFileName(uploadRes.fileName);

      setStep(STEPS.SUMMARIZING);
      const summarizeRes = await summarizePolicy(uploadRes.policyId);
      setSummary(summarizeRes.summary);

      navigate('/summary');
    } catch (err) {
      setError(getErrorMessage(err));
      setStep(STEPS.ERROR);
    }
  };

  const isBusy = step === STEPS.UPLOADING || step === STEPS.SUMMARIZING;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <h1 className="section-title">Upload a Policy Document</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          We'll extract the text and generate a simple, structured summary for you.
        </p>
      </div>

      <div className="card">
        <UploadBox onFileSelected={handleFileSelected} disabled={isBusy} />

        {isBusy && (
          <LoadingSpinner
            label={step === STEPS.UPLOADING ? 'Uploading and reading your document...' : 'Generating your simple summary...'}
          />
        )}

        {step === STEPS.ERROR && (
          <p className="mt-4 text-sm text-red-600 dark:text-red-400 text-center">{error}</p>
        )}
      </div>

      <p className="text-xs text-gray-400 text-center mt-6">
        Your document is processed to generate a summary and is not shared with third parties beyond the AI provider used to generate it.
      </p>
    </div>
  );
}
