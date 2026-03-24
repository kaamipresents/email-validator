import React from 'react';

export default function Blocklist() {
  const blocklistData = [
    { email: 'spam-sender@malicious.ru', type: 'Individual', added: 'Oct 12, 2023', author: 'Added by: Admin-04', icon: 'alternate_email', theme: 'primary' },
    { email: '*.temporary-mail.net', type: 'Wildcard', added: 'Oct 09, 2023', author: 'Automated via Intelligence API', icon: 'domain', theme: 'tertiary' },
    { email: 'banned-user@gmail.com', type: 'Individual', added: 'Sep 28, 2023', author: 'Policy Violation (Manual)', icon: 'alternate_email', theme: 'primary' },
    { email: 'disposable-service.biz', type: 'Wildcard', added: 'Sep 25, 2023', author: 'Bulk List Import', icon: 'domain', theme: 'tertiary' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-12 animate-in fade-in zoom-in duration-300">
      {/* Header Section */}
      <section className="mb-12">
        <h2 className="font-headline text-5xl font-bold text-on-surface mb-4 leading-tight">Strategic Blocklist</h2>
        <p className="font-body text-secondary text-lg max-w-2xl leading-relaxed">
          Manage high-priority domain exclusions and email suppression lists with architectural precision. These entries bypass all validation logic.
        </p>
      </section>

      {/* Search & Add Bar */}
      <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm mb-12 flex flex-col md:flex-row gap-4 items-center ring-1 ring-outline-variant/10">
        <div className="relative flex-1 w-full group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
          <input 
            type="text" 
            placeholder="Enter domain (e.g., example.com) or specific email..." 
            className="w-full pl-12 pr-4 py-3 bg-background border-none ring-1 ring-outline-variant/30 rounded-lg focus:ring-2 focus:ring-primary focus:bg-white transition-all font-body text-on-surface outline-none" 
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select className="bg-background border-none ring-1 ring-outline-variant/30 rounded-lg py-3 px-4 font-label text-sm text-on-surface-variant focus:ring-2 focus:ring-primary outline-none cursor-pointer">
            <option>Individual Email</option>
            <option>Wildcard Domain</option>
          </select>
          <button className="bg-primary text-white px-8 py-3 rounded-lg font-label font-semibold hover:bg-primary-container transition-all active:scale-95 whitespace-nowrap">
            Add to Registry
          </button>
        </div>
      </div>

      {/* Bento-style Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary">
          <p className="font-label text-xs uppercase tracking-tighter text-secondary mb-1">Total Exclusions</p>
          <h3 className="font-headline text-3xl font-bold text-on-surface">1,284</h3>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl">
          <p className="font-label text-xs uppercase tracking-tighter text-secondary mb-1">Last Updated</p>
          <h3 className="font-headline text-3xl font-bold text-on-surface">14m ago</h3>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-tertiary">
          <p className="font-label text-xs uppercase tracking-tighter text-secondary mb-1">Global Sync Status</p>
          <h3 className="font-headline text-3xl font-bold text-on-surface">Active</h3>
        </div>
      </div>

      {/* Blocklist Table */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm ring-1 ring-outline-variant/10">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-high/50">
              <th className="px-8 py-5 font-label text-xs uppercase tracking-widest text-secondary font-semibold">Entry Details</th>
              <th className="px-8 py-5 font-label text-xs uppercase tracking-widest text-secondary font-semibold">Classification</th>
              <th className="px-8 py-5 font-label text-xs uppercase tracking-widest text-secondary font-semibold">Registration Date</th>
              <th className="px-8 py-5 font-label text-xs uppercase tracking-widest text-secondary font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {blocklistData.map((item, idx) => (
              <tr key={idx} className={`hover:bg-slate-50/50 transition-colors group ${item.theme === 'tertiary' ? 'bg-surface-container-low/20' : ''}`}>
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-3">
                    <div className={`h-10 w-10 rounded flex items-center justify-center ${item.theme === 'primary' ? 'bg-primary-fixed/30 text-primary' : 'bg-tertiary-fixed/30 text-tertiary'}`}>
                      <span className="material-symbols-outlined fill-icon">{item.icon}</span>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-on-surface">{item.email}</p>
                      <p className="font-label text-xs text-secondary">{item.author}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${item.theme === 'primary' ? 'bg-on-surface/5 text-secondary' : 'bg-tertiary/10 text-tertiary'}`}>
                    {item.type}
                  </span>
                </td>
                <td className="px-8 py-6 font-body text-sm text-on-surface-variant">{item.added}</td>
                <td className="px-8 py-6 text-right">
                  <button className="text-error font-label text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity hover:underline">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Pagination Footer */}
        <div className="px-8 py-4 bg-surface-container-low/30 flex justify-between items-center">
          <p className="font-label text-xs text-secondary italic">Showing 1-4 of 1,284 entries</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white ring-1 ring-outline-variant/30 rounded text-xs font-semibold text-on-surface hover:bg-slate-50 transition-colors shadow-sm">Previous</button>
            <button className="px-3 py-1 bg-white ring-1 ring-outline-variant/30 rounded text-xs font-semibold text-on-surface hover:bg-slate-50 transition-colors shadow-sm">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
