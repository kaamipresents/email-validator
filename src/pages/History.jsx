import React from 'react';

export default function History() {
  const historyData = [
    { email: 'julian.vance@archival.edu', status: 'Valid', statusTheme: 'emerald', syntax: true, domain: true, mx: true, date: 'Oct 24, 2023 · 14:22' },
    { email: 'temp_user_99@protonmail.ch', status: 'Risky', statusTheme: 'amber', syntax: true, domain: true, mx: false, date: 'Oct 24, 2023 · 12:05' },
    { email: 'marketing@non-existent-domain.co', status: 'Invalid', statusTheme: 'error', syntax: true, domain: false, mx: false, date: 'Oct 23, 2023 · 09:44' },
    { email: 'elara.stark@nexus-prime.com', status: 'Valid', statusTheme: 'emerald', syntax: true, domain: true, mx: true, date: 'Oct 23, 2023 · 08:12' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in zoom-in duration-300">
      {/* Header Section */}
      <header className="mb-12">
        <h1 className="text-5xl font-bold font-headline text-on-surface leading-tight mb-4 tracking-tight">Verification Archives</h1>
        <p className="text-on-surface-variant font-body text-lg max-w-2xl">A comprehensive historical ledger of email intelligence operations and validation telemetry.</p>
      </header>

      {/* Filter Bar */}
      <section className="mb-8 flex flex-wrap items-center justify-between gap-6 bg-surface-container-low p-6 rounded-xl">
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <select className="appearance-none bg-surface-container-lowest border-none px-6 py-3 pr-10 rounded-lg text-sm font-medium label-text focus:ring-2 focus:ring-primary outline-none cursor-pointer">
              <option>All Statuses</option>
              <option>Valid</option>
              <option>Invalid</option>
              <option>Risky</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
          </div>
          <div className="relative">
            <select className="appearance-none bg-surface-container-lowest border-none px-6 py-3 pr-10 rounded-lg text-sm font-medium label-text focus:ring-2 focus:ring-primary outline-none cursor-pointer">
              <option>Past 30 Days</option>
              <option>Last Quarter</option>
              <option>Custom Range</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">calendar_today</span>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-primary font-medium hover:underline label-text">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Advanced Filters
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-surface-container-highest text-on-surface-variant px-5 py-3 rounded-lg flex items-center gap-2 hover:bg-surface-dim transition-colors label-text text-sm font-semibold shadow-sm">
            <span className="material-symbols-outlined text-lg">download</span>
            Export CSV
          </button>
          <div className="h-10 w-px bg-outline-variant/30"></div>
          <p className="text-on-surface-variant label-text text-sm font-medium">1,284 records found</p>
        </div>
      </section>

      {/* Archives Table */}
      <section className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline">Email Entity</th>
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline text-center">Disposition</th>
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline">Syntax</th>
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline">Domain</th>
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline">MX Record</th>
                <th className="px-6 py-5 label-text text-xs font-bold uppercase tracking-widest text-outline text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {historyData.map((row, idx) => {
                const badgeBg = row.statusTheme === 'emerald' ? 'bg-emerald-50 text-emerald-700' : 
                                row.statusTheme === 'amber' ? 'bg-amber-50 text-amber-700' : 
                                'bg-error-container text-on-error-container';
                const dotBg = row.statusTheme === 'emerald' ? 'bg-emerald-500' :
                              row.statusTheme === 'amber' ? 'bg-amber-500' :
                              'bg-error';

                return (
                  <tr key={idx} className="hover:bg-surface-container-low transition-colors duration-150 group">
                    <td className="px-6 py-6">
                      <span className="font-body font-semibold text-on-surface">{row.email}</span>
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold label-text ${badgeBg}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${dotBg}`}></span>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <span className={`material-symbols-outlined fill-icon ${row.syntax ? 'text-emerald-500' : 'text-error'}`}>
                        {row.syntax ? 'check_circle' : 'cancel'}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <span className={`material-symbols-outlined fill-icon ${row.domain ? 'text-emerald-500' : 'text-error'}`}>
                        {row.domain ? 'check_circle' : 'cancel'}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <span className={`material-symbols-outlined fill-icon ${row.mx ? (row.statusTheme === 'amber' ? 'text-amber-500' : 'text-emerald-500') : 'text-error'}`}>
                        {row.mx ? (row.statusTheme === 'amber' ? 'warning' : 'check_circle') : 'cancel'}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <span className="text-on-surface-variant label-text text-sm">{row.date}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <footer className="px-6 py-6 flex items-center justify-between border-t border-surface-container">
          <p className="text-sm text-on-surface-variant label-text font-medium">Showing <span className="text-on-surface font-bold">1-4</span> of 1,284</p>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 rounded flex items-center justify-center text-outline-variant hover:bg-surface-container transition-colors" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 rounded bg-primary-container text-white font-bold text-sm label-text shadow-sm">1</button>
            <button className="w-10 h-10 rounded hover:bg-surface-container text-on-surface-variant font-medium text-sm label-text transition-colors">2</button>
            <button className="w-10 h-10 rounded hover:bg-surface-container text-on-surface-variant font-medium text-sm label-text transition-colors">3</button>
            <span className="px-2 text-outline-variant">...</span>
            <button className="w-10 h-10 rounded hover:bg-surface-container text-on-surface-variant font-medium text-sm label-text transition-colors">26</button>
            <button className="w-10 h-10 rounded flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors shadow-sm">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </footer>
      </section>

      {/* Informational Footer */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-surface-container-low p-8 rounded-2xl">
          <span className="material-symbols-outlined text-tertiary mb-4 text-3xl">history_edu</span>
          <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Immutable Logs</h3>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed">Every verification event is timestamped and cryptographically hashed for audit compliance.</p>
        </div>
        <div className="bg-surface-container-low p-8 rounded-2xl">
          <span className="material-symbols-outlined text-primary mb-4 text-3xl">analytics</span>
          <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Trend Analysis</h3>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed">Aggregated data suggests a 4.2% increase in domain reputation across your last 1,000 checks.</p>
        </div>
        <div className="bg-surface-container-low p-8 rounded-2xl">
          <span className="material-symbols-outlined text-on-surface-variant mb-4 text-3xl">security</span>
          <h3 className="text-xl font-bold font-headline mb-2 text-on-surface">Secure Storage</h3>
          <p className="text-on-surface-variant font-body text-sm leading-relaxed">Archived data is encrypted at rest using AES-256 standards with rotating master keys.</p>
        </div>
      </div>
    </div>
  );
}
