import React, { createContext, useContext, useState } from 'react';

const PolicyContext = createContext(null);

/**
 * Holds the currently active policy (uploaded doc + generated summary + chat history)
 * so it can be shared across the Upload, Summary, Chat, and Eligibility pages.
 */
export function PolicyProvider({ children }) {
  const [policyId, setPolicyId] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [summary, setSummary] = useState(null);
  const [translatedSummary, setTranslatedSummary] = useState(null);
  const [language, setLanguage] = useState('en');
  const [chatHistory, setChatHistory] = useState([]);

  const resetPolicy = () => {
    setPolicyId(null);
    setFileName(null);
    setSummary(null);
    setTranslatedSummary(null);
    setLanguage('en');
    setChatHistory([]);
  };

  return (
    <PolicyContext.Provider
      value={{
        policyId, setPolicyId,
        fileName, setFileName,
        summary, setSummary,
        translatedSummary, setTranslatedSummary,
        language, setLanguage,
        chatHistory, setChatHistory,
        resetPolicy
      }}
    >
      {children}
    </PolicyContext.Provider>
  );
}

export function usePolicy() {
  const ctx = useContext(PolicyContext);
  if (!ctx) throw new Error('usePolicy must be used within PolicyProvider');
  return ctx;
}
