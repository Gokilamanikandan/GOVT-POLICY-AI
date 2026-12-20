import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, ClipboardList } from 'lucide-react';
import { checkEligibility, getErrorMessage } from '../services/api.js';
import { usePolicy } from '../context/PolicyContext.jsx';
import LoadingSpinner from './LoadingSpinner.jsx';

const initialForm = { age: '', occupation: '', annualIncome: '', state: '', category: '', notes: '' };

export default function EligibilityForm() {
  const { policyId } = usePolicy();
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!policyId) return;
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const data = await checkEligibility(policyId, form);
      setResult(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  if (!policyId) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-600 dark:text-gray-300">Upload and summarize a policy first to check eligibility.</p>
      </div>
    );
  }

  const eligibleIcon = {
    'Yes': <CheckCircle2 className="text-green-600" size={22} />,
    'No': <XCircle className="text-red-600" size={22} />
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="text-govblue-600" size={20} />
          <h3 className="font-semibold">Your Details</h3>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="input-field" placeholder="Age" type="number" value={form.age} onChange={update('age')} />
          <input className="input-field" placeholder="Occupation" value={form.occupation} onChange={update('occupation')} />
          <input className="input-field" placeholder="Annual Income (₹)" type="number" value={form.annualIncome} onChange={update('annualIncome')} />
          <input className="input-field" placeholder="State" value={form.state} onChange={update('state')} />
          <input className="input-field" placeholder="Category (e.g. General/OBC/SC/ST, optional)" value={form.category} onChange={update('category')} />
          <textarea className="input-field" placeholder="Anything else relevant (optional)" rows={3} value={form.notes} onChange={update('notes')} />
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            Check Eligibility
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-3">This is an AI-generated estimate, not an official determination.</p>
      </div>

      <div className="card">
        {loading && <LoadingSpinner label="Checking eligibility..." />}
        {!loading && error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        {!loading && !error && !result && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-12">
            Fill in your details to see your eligibility result here.
          </p>
        )}
        {!loading && result && (
          <div className="space-y-4 fade-in">
            <div className="flex items-center gap-2">
              {eligibleIcon[result.eligible] || <HelpCircle className="text-amber-500" size={22} />}
              <h3 className="text-lg font-bold">{result.eligible}</h3>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300">{result.reasoning}</p>

            {result.missingCriteria?.length > 0 && (
              <div>
                <p className="font-semibold text-sm mb-1">Double-check these:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  {result.missingCriteria.map((m, i) => <li key={i}>{m}</li>)}
                </ul>
              </div>
            )}

            {result.nextSteps?.length > 0 && (
              <div>
                <p className="font-semibold text-sm mb-1">Next steps:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  {result.nextSteps.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
