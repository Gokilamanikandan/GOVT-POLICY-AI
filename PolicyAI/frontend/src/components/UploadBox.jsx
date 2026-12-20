import React, { useCallback, useRef, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

/**
 * Drag-and-drop + click-to-browse PDF uploader.
 * Calls onFileSelected(file) once a valid PDF is chosen.
 */
export default function UploadBox({ onFileSelected, disabled }) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    setError('');
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('File is too large. Max size is 15MB.');
      return;
    }
    setSelectedFile(file);
    onFileSelected(file);
  }, [onFileSelected]);

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-colors
          ${dragOver ? 'border-govblue-500 bg-govblue-50 dark:bg-govblue-900/30' : 'border-gray-300 dark:border-gray-700'}
          ${disabled ? 'opacity-60 cursor-not-allowed' : 'hover:border-govblue-400 hover:bg-govblue-50/50 dark:hover:bg-govblue-900/20'}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          className="hidden"
          disabled={disabled}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <div className="w-14 h-14 rounded-full bg-govblue-100 dark:bg-govblue-900 flex items-center justify-center text-govblue-700 dark:text-govblue-300">
          <UploadCloud size={26} />
        </div>
        <div>
          <p className="font-semibold text-gray-800 dark:text-gray-100">Drag & drop your policy PDF here</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">or click to browse — PDF only, up to 15MB</p>
        </div>
      </div>

      {selectedFile && (
        <div className="mt-4 flex items-center justify-between card !p-3 fade-in">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="text-govblue-600 shrink-0" size={20} />
            <span className="truncate text-sm font-medium">{selectedFile.name}</span>
          </div>
          <button onClick={(e) => { e.stopPropagation(); clearFile(); }} className="p-1 text-gray-400 hover:text-red-500">
            <X size={18} />
          </button>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
