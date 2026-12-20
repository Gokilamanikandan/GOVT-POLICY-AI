import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, MessageSquareText, ShieldCheck } from 'lucide-react';
import jsPDF from 'jspdf';
import SummaryCard from '../components/SummaryCard.jsx';
import LanguageSelector from '../components/LanguageSelector.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { usePolicy } from '../context/PolicyContext.jsx';
import { translateSummary as translateSummaryAPI, getErrorMessage } from '../services/api.js';

export default function SummaryPage() {
  const navigate = useNavigate();
  const { policyId, fileName, summary, translatedSummary, setTranslatedSummary, language, setLanguage } = usePolicy();
  const [loadingTranslation, setLoadingTranslation] = useState(false);
  const [error, setError] = useState('');

  const displayedSummary = language === 'en' ? summary : (translatedSummary || summary);

  const handleLanguageChange = async (lang) => {
    setLanguage(lang);
    setError('');
    if (lang === 'en') {
      setTranslatedSummary(null);
      return;
    }
    setLoadingTranslation(true);
    try {
      const res = await translateSummaryAPI(policyId, lang);
      setTranslatedSummary(res.translatedSummary);
    } catch (err) {
      setError(getErrorMessage(err));
      setLanguage('en');
    } finally {
      setLoadingTranslation(false);
    }
  };

  const handleDownloadPDF = () => {
    if (!displayedSummary) return;
    const doc = new jsPDF();
    const margin = 14;
    let y = 18;
    const lineHeight = 6;
    const pageHeight = doc.internal.pageSize.getHeight();

    const addLine = (text, opts = {}) => {
      const { size = 11, bold = false, gap = lineHeight } = opts;
      doc.setFontSize(size);
      doc.setFont(undefined, bold ? 'bold' : 'normal');
      const lines = doc.splitTextToSize(text, 180);
      lines.forEach(line => {
        if (y > pageHeight - 15) { doc.addPage(); y = 18; }
        doc.text(line, margin, y);
        y += gap;
      });
    };

    addLine(displayedSummary.title || 'Policy Summary', { size: 16, bold: true, gap: 9 });
    addLine('Simple Summary', { size: 12, bold: true });
    addLine(displayedSummary.simpleSummary || '', {});
    y += 2;
    addLine('Purpose', { size: 12, bold: true });
    addLine(displayedSummary.purpose || '', {});
    y += 2;

    const bulletSection = (title, items) => {
      addLine(title, { size: 12, bold: true });
      (items && items.length ? items : ['Not specified in the document.']).forEach(item => addLine(`- ${item}`, {}));
      y += 2;
    };
    bulletSection('Eligibility', displayedSummary.eligibility);
    bulletSection('Benefits', displayedSummary.benefits);
    bulletSection('Required Documents', displayedSummary.requiredDocuments);
    bulletSection('Important Dates', displayedSummary.importantDates);

    doc.save(`${(displayedSummary.title || 'policy-summary').replace(/\s+/g, '_')}.pdf`);
  };

  if (!summary) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-gray-600 dark:text-gray-300">No summary yet. Upload a policy document first.</p>
        <button onClick={() => navigate('/upload')} className="btn-primary mt-6">Upload Policy</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-gray-400">{fileName}</p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <LanguageSelector value={language} onChange={handleLanguageChange} disabled={loadingTranslation} />
          <button onClick={handleDownloadPDF} className="btn-secondary">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>}

      {loadingTranslation ? <LoadingSpinner label="Translating summary..." /> : <SummaryCard summary={displayedSummary} />}

      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-10">
        <button onClick={() => navigate('/chat')} className="btn-primary">
          <MessageSquareText size={16} /> Ask AI About This Policy
        </button>
        <button onClick={() => navigate('/eligibility')} className="btn-secondary">
          <ShieldCheck size={16} /> Check My Eligibility
        </button>
      </div>
    </div>
  );
}
