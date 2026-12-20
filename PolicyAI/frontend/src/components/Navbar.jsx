import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Landmark, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/upload', label: 'Upload Policy' },
  { to: '/chat', label: 'AI Chat' },
  { to: '/eligibility', label: 'Eligibility Checker' },
  { to: '/about', label: 'About' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-govblue-700 dark:text-govblue-300 bg-govblue-50 dark:bg-govblue-900/40'
        : 'text-gray-600 dark:text-gray-300 hover:text-govblue-700 dark:hover:text-govblue-300 hover:bg-gray-100 dark:hover:bg-gray-800'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-950/90 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <NavLink to="/" className="flex items-center gap-2 font-extrabold text-govblue-800 dark:text-govblue-200 text-lg">
          <Landmark size={22} />
          PolicyAI
        </NavLink>

        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-1 fade-in">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <div className="pt-2">
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
