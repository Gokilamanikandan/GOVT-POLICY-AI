import React from 'react';

export default function LoadingSpinner({ label = 'Processing...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 fade-in">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-govblue-100 dark:border-govblue-900"></div>
        <div className="absolute inset-0 rounded-full border-4 border-govblue-600 border-t-transparent animate-spin"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">{label}</p>
    </div>
  );
}
