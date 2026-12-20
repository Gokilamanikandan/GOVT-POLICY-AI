import React from 'react';
import { ShieldCheck, Sparkles, Users2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="text-center mb-10">
        <h1 className="section-title">About PolicyAI</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Making government policy accessible to every citizen.
        </p>
      </div>

      <div className="card space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
        <p>
          Government policy documents are often long, filled with legal terms, and hard for ordinary citizens
          to understand. PolicyAI was built to close that gap: upload any policy PDF and get a short, plain-language
          summary covering its purpose, eligibility, benefits, required documents, and important dates.
        </p>
        <p>
          Beyond summaries, PolicyAI lets you ask follow-up questions in a chat interface, check your eligibility
          for a scheme based on your own details, and read the summary in your preferred regional language.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mt-8">
        <div className="card text-center">
          <Sparkles className="mx-auto text-govblue-600 mb-2" size={26} />
          <p className="font-semibold text-sm">AI-Powered</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Grounded summaries generated from the document you upload.</p>
        </div>
        <div className="card text-center">
          <Users2 className="mx-auto text-govblue-600 mb-2" size={26} />
          <p className="font-semibold text-sm">Citizen-First</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Plain language, no legal jargon, built for everyone.</p>
        </div>
        <div className="card text-center">
          <ShieldCheck className="mx-auto text-govblue-600 mb-2" size={26} />
          <p className="font-semibold text-sm">Informational Only</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Not an official government service — always verify with authorities.</p>
        </div>
      </div>
    </div>
  );
}
