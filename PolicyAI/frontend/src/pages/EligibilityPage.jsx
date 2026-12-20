import React from 'react';
import EligibilityForm from '../components/EligibilityForm.jsx';

export default function EligibilityPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <h1 className="section-title">Eligibility Checker</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Enter your details to get an instant, document-grounded eligibility estimate.
        </p>
      </div>
      <EligibilityForm />
    </div>
  );
}
