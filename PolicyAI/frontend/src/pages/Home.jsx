import React from 'react';
import { Link } from 'react-router-dom';
import { UploadCloud, MessageSquareText, ShieldCheck, Languages, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: UploadCloud,
    title: 'Upload Any Policy PDF',
    desc: 'Drag and drop a government scheme or policy document and let AI do the reading for you.'
  },
  {
    icon: MessageSquareText,
    title: 'Plain-Language Summaries',
    desc: 'Purpose, eligibility, benefits, documents, and dates — explained simply, with no jargon.'
  },
  {
    icon: ShieldCheck,
    title: 'Eligibility Checker',
    desc: 'Enter a few details and get an instant, document-grounded eligibility estimate.'
  },
  {
    icon: Languages,
    title: 'Regional Language Support',
    desc: 'Read your summary in English, Tamil, or Hindi with one click.'
  }
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-govblue-50 to-transparent dark:from-govblue-950 dark:to-transparent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <span className="inline-block text-xs font-semibold tracking-wide uppercase text-govblue-700 dark:text-govblue-300 bg-govblue-100 dark:bg-govblue-900 px-3 py-1 rounded-full mb-4">
            AI for Citizen Empowerment
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-govblue-900 dark:text-white leading-tight">
            Understand Government Policies<br className="hidden sm:block" /> in Plain Language
          </h1>
          <p className="mt-5 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            PolicyAI turns long, complex policy documents into short, simple summaries — so every citizen can know
            their rights and benefits, ask questions, and check eligibility in seconds.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/upload" className="btn-primary text-base px-6 py-3">
              Upload a Policy <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-secondary text-base px-6 py-3">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Everything You Need, In One Place</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">From upload to understanding, in four simple steps.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="card hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-11 h-11 rounded-xl bg-govblue-100 dark:bg-govblue-900 text-govblue-700 dark:text-govblue-300 flex items-center justify-center mb-4">
                <f.icon size={22} />
              </div>
              <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="card bg-govblue-600 dark:bg-govblue-700 border-none text-white text-center py-12">
          <h2 className="text-2xl sm:text-3xl font-bold">Ready to understand your rights?</h2>
          <p className="mt-2 text-govblue-100">Upload a policy document and get a clear summary in under a minute.</p>
          <Link to="/upload" className="inline-flex items-center gap-2 bg-white text-govblue-700 font-semibold px-6 py-3 rounded-xl mt-6 hover:bg-govblue-50 transition-colors">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
