import React from 'react';
import ChatBox from '../components/ChatBox.jsx';
import { usePolicy } from '../context/PolicyContext.jsx';

export default function ChatPage() {
  const { fileName } = usePolicy();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-8">
        <h1 className="section-title">Ask PolicyAI</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          {fileName ? `Ask questions about "${fileName}"` : 'Ask questions about your uploaded policy document'}
        </p>
      </div>
      <ChatBox />
    </div>
  );
}
