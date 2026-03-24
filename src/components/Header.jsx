import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Header() {
  const getHeaderLinkClass = ({ isActive }) =>
    `font-headline text-lg transition-colors duration-200 ${
      isActive
        ? 'text-primary border-b-2 border-primary pb-1'
        : 'text-secondary hover:text-primary font-body pb-[6px]'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl shadow-sm border-b border-surface-container/50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold font-headline text-primary lg:hidden">Alexandria</Link>
          <Link to="/" className="text-xl font-bold font-headline text-primary hidden lg:block opacity-0 lg:w-48">Placeholder</Link>
          <nav className="hidden md:flex items-center gap-8 tracking-wide">
            <NavLink to="/" className={getHeaderLinkClass} end>Dashboard</NavLink>
            <NavLink to="/history" className={getHeaderLinkClass}>History</NavLink>
            <NavLink to="/docs" className={getHeaderLinkClass}>API Docs</NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/settings" className="material-symbols-outlined text-secondary hover:text-primary transition-colors duration-200 active:scale-95">settings</Link>
          <Link to="/help" className="material-symbols-outlined text-secondary hover:text-primary transition-colors duration-200 active:scale-95">help_outline</Link>
          <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-container ring-2 ring-transparent hover:ring-primary/30 transition-all cursor-pointer">
            <img alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGYoA4E5JjmNAsgkbZgfT28Vrm5dgkvAIVOt9XJm6mbagDQeggAFrug3PEZuHJntTI3k-Tvy6i_BXhsSh_qhkVi3z8f5Hm5Tmxi-Q2bRk4g9-HEWVJ4vC5t1KXg6YeSlnO_wwn70vWpmEA13Lc1HVcbCLCPzb9PiZS86DSp4oFbTSmNLzygABCLktITPPabYvgy4PLWrJ17dKvHcq685YP3how4-MjHtb2MCn88rmoyAPaa5TebexOr2UGbvkkkgqM-njVaiLd" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
}
