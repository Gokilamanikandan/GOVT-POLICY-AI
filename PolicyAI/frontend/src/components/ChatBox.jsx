import React, { useEffect, useRef, useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { sendChatMessage, getErrorMessage } from '../services/api.js';
import { usePolicy } from '../context/PolicyContext.jsx';

export default function ChatBox() {
  const { policyId, chatHistory, setChatHistory } = usePolicy();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  const handleSend = async (e) => {
    e.preventDefault();
    const message = input.trim();
    if (!message || !policyId) return;

    setError('');
    setChatHistory(prev => [...prev, { role: 'user', content: message }]);
    setInput('');
    setLoading(true);

    try {
      const data = await sendChatMessage(policyId, message);
      setChatHistory(data.chatHistory);
    } catch (err) {
      setError(getErrorMessage(err));
      setChatHistory(prev => prev.slice(0, -1)); // roll back optimistic user message
    } finally {
      setLoading(false);
    }
  };

  if (!policyId) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-600 dark:text-gray-300">Upload a policy document first to start chatting about it.</p>
      </div>
    );
  }

  return (
    <div className="card flex flex-col h-[65vh]">
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {chatHistory.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-8">
            Ask anything about this policy — e.g. "Am I eligible?" or "What documents do I need?"
          </p>
        )}
        {chatHistory.map((turn, i) => (
          <div key={i} className={`flex gap-2 ${turn.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {turn.role !== 'user' && (
              <div className="w-8 h-8 rounded-full bg-govblue-100 dark:bg-govblue-900 text-govblue-700 dark:text-govblue-300 flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
            )}
            <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              turn.role === 'user'
                ? 'bg-govblue-600 text-white rounded-br-sm'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-bl-sm'
            }`}>
              {turn.content}
            </div>
            {turn.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                <User size={16} />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-2 justify-start">
            <div className="w-8 h-8 rounded-full bg-govblue-100 dark:bg-govblue-900 text-govblue-700 dark:text-govblue-300 flex items-center justify-center shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
              Typing...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400 mt-2">{error}</p>}

      <form onSubmit={handleSend} className="mt-4 flex items-center gap-2 border-t border-gray-200 dark:border-gray-800 pt-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          className="input-field"
          disabled={loading}
        />
        <button type="submit" className="btn-primary !px-4" disabled={loading || !input.trim()}>
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
