import React from 'react';
import { Target, Users, Gift, FileCheck2, CalendarClock, BookOpen } from 'lucide-react';

function Section({ icon: Icon, title, children }) {
  return (
    <div className="card fade-in">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-9 h-9 rounded-lg bg-govblue-100 dark:bg-govblue-900 text-govblue-700 dark:text-govblue-300 flex items-center justify-center">
          <Icon size={18} />
        </div>
        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function BulletList({ items }) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">Not specified in the document.</p>;
  }
  return (
    <ul className="space-y-1.5 text-sm text-gray-700 dark:text-gray-300 list-disc list-inside">
      {items.map((item, i) => <li key={i}>{typeof item === 'string' ? item : JSON.stringify(item)}</li>)}
    </ul>
  );
}

/**
 * Renders the structured policy summary returned by /summarize (or /translate).
 */
export default function SummaryCard({ summary }) {
  if (!summary) return null;

  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <p className="text-sm uppercase tracking-wide text-govblue-600 dark:text-govblue-300 font-semibold">Policy Summary</p>
        <h2 className="section-title mt-1">{summary.title || 'Untitled Policy'}</h2>
      </div>

      <Section icon={BookOpen} title="Simple Summary">
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{summary.simpleSummary}</p>
      </Section>

      <div className="grid md:grid-cols-2 gap-6">
        <Section icon={Target} title="Purpose">
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{summary.purpose}</p>
        </Section>

        <Section icon={Users} title="Eligibility">
          <BulletList items={summary.eligibility} />
        </Section>

        <Section icon={Gift} title="Benefits">
          <BulletList items={summary.benefits} />
        </Section>

        <Section icon={FileCheck2} title="Required Documents">
          <BulletList items={summary.requiredDocuments} />
        </Section>

        <Section icon={CalendarClock} title="Important Dates">
          <BulletList items={summary.importantDates} />
        </Section>

        {summary.keyTerms && summary.keyTerms.length > 0 && (
          <Section icon={BookOpen} title="Key Terms Explained">
            <ul className="space-y-2 text-sm">
              {summary.keyTerms.map((kt, i) => (
                <li key={i}>
                  <span className="font-semibold text-gray-800 dark:text-gray-100">{kt.term}: </span>
                  <span className="text-gray-600 dark:text-gray-300">{kt.explanation}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </div>
  );
}
