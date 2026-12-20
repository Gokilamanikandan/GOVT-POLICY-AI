import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-sm text-gray-500 dark:text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} PolicyAI — Government Policy Summarization & Citizen Assistant.</p>
        <p>Built for citizen empowerment. Not an official government service.</p>
      </div>
    </footer>
  );
}
