import React from 'react';

export default function Settings() {
  return (
    <div className="max-w-6xl mx-auto px-8 py-16 animate-in fade-in zoom-in duration-300">
      {/* Header Section */}
      <header className="mb-16">
        <h2 className="font-headline text-5xl text-on-surface leading-tight tracking-tight mb-4">Account Architecture</h2>
        <p className="font-body text-secondary text-lg max-w-2xl leading-relaxed">
          Configure your curator environment, manage security protocols, and oversee your validation infrastructure.
        </p>
      </header>

      {/* Settings Layout: Asymmetric Bento */}
      <div className="grid grid-cols-12 gap-12 items-start">
        {/* Vertical Tabs (Navigation) - Fixed on Desktop normally, but keeping original structure */}
        <nav className="col-span-12 lg:col-span-3 space-y-6 lg:sticky lg:top-32">
          {['Profile', 'Security', 'API Access', 'Billing'].map((tab, idx) => (
            <a key={idx} href={`#${tab.toLowerCase().replace(' ', '-')}`} className="group flex flex-col items-start pb-4 border-b border-transparent hover:border-outline-variant transition-all outline-none">
              <span className="label-text text-[10px] uppercase tracking-[0.2em] text-tertiary mb-1">
                {idx === 0 ? 'Identity' : idx === 1 ? 'Protection' : idx === 2 ? 'Connectivity' : 'Subscription'}
              </span>
              <span className="font-headline text-xl text-on-surface group-hover:text-primary transition-colors">{tab}</span>
            </a>
          ))}
        </nav>

        {/* Settings Panels */}
        <div className="col-span-12 lg:col-span-9 space-y-24 pb-32">
          
          {/* Profile Section */}
          <section id="profile" className="scroll-mt-32">
            <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-headline text-2xl mb-8">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="label-text text-xs font-semibold text-secondary uppercase tracking-widest">Full Name</label>
                  <input type="text" defaultValue="Julian Alexander" className="w-full bg-surface-container-low border-none rounded-lg p-4 font-body focus:ring-2 focus:ring-primary text-on-surface outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="label-text text-xs font-semibold text-secondary uppercase tracking-widest">Email Address</label>
                  <input type="email" defaultValue="julian@alexandria.io" className="w-full bg-surface-container-low border-none rounded-lg p-4 font-body focus:ring-2 focus:ring-primary text-on-surface outline-none transition-all" />
                </div>
                <div className="md:col-span-2 flex justify-end">
                  <button className="bg-primary text-white rounded-lg px-6 py-3 font-label font-semibold text-sm hover:bg-opacity-90 active:scale-95 transition-all shadow-sm">Save Changes</button>
                </div>
              </div>
            </div>
          </section>

          {/* Security Section */}
          <section id="security" className="scroll-mt-32">
            <div className="bg-surface-container-low p-10 rounded-xl border border-slate-100 shadow-sm">
              <h3 className="font-headline text-2xl mb-8">Security Protocols</h3>
              <div className="space-y-8">
                <div className="flex items-center justify-between p-6 bg-white rounded-lg shadow-sm border border-slate-50">
                  <div>
                    <p className="font-body font-semibold text-on-surface">Change Password</p>
                    <p className="text-sm text-secondary font-body">Last updated 4 months ago</p>
                  </div>
                  <button className="bg-surface-container px-6 py-2 rounded-lg text-sm font-label font-bold text-primary hover:bg-primary-fixed transition-colors">Update</button>
                </div>
                <div className="flex items-center justify-between p-6 bg-white rounded-lg shadow-sm border border-slate-50">
                  <div>
                    <p className="font-body font-semibold text-on-surface">Two-Factor Authentication</p>
                    <p className="text-sm text-secondary font-body">Active via Authenticator App</p>
                  </div>
                  <button className="text-error font-label font-bold text-sm hover:underline hover:text-red-700 transition-colors">Deactivate</button>
                </div>
              </div>
            </div>
          </section>

          {/* API Access Section */}
          <section id="api-access" className="scroll-mt-32">
            <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100 border-t-4 border-t-primary">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                  <h3 className="font-headline text-2xl">API Orchestration</h3>
                  <p className="text-secondary text-sm font-body mt-2">Manage programmatic access to the Validator engine.</p>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-lg text-sm font-label font-bold flex items-center shadow-md shadow-primary/20 hover:bg-opacity-90 transition-all active:scale-95 whitespace-nowrap">
                  <span className="material-symbols-outlined mr-2 text-base">add</span>
                  Generate New Key
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-5 bg-surface-container-lowest rounded-lg border border-outline-variant/30 hover:border-primary/50 transition-colors group">
                  <div className="flex flex-col">
                    <span className="label-text text-[10px] text-tertiary-container font-bold uppercase mb-1">Production Key</span>
                    <code className="text-sm font-mono text-secondary tracking-tight">pk_live_4eC39HqLyjWDarjtT1zdp7dc</code>
                  </div>
                  <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors active:scale-90 opacity-0 group-hover:opacity-100" title="Copy to clipboard">
                    <span className="material-symbols-outlined">content_copy</span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-5 bg-surface-container-lowest rounded-lg border border-outline-variant/30 hover:border-primary/50 transition-colors group">
                  <div className="flex flex-col">
                    <span className="label-text text-[10px] text-tertiary-container font-bold uppercase mb-1">Sandbox Key</span>
                    <code className="text-sm font-mono text-secondary tracking-tight">pk_test_8rG12XmZpaKDsqrtS5ybz2vb</code>
                  </div>
                  <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors active:scale-90 opacity-0 group-hover:opacity-100" title="Copy to clipboard">
                    <span className="material-symbols-outlined">content_copy</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Billing Section */}
          <section id="billing" className="scroll-mt-32">
            <h3 className="font-headline text-2xl mb-8">Subscription & Invoices</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Current Plan Card */}
              <div className="md:col-span-1 bg-surface-dim p-8 rounded-xl flex flex-col shadow-inner">
                <span className="label-text text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Current Tier</span>
                <h4 className="font-headline text-3xl mt-4 text-primary">Institutional</h4>
                <p className="text-sm font-body text-secondary mt-2">Next renewal: Oct 12, 2024</p>
                <div className="mt-auto pt-8">
                  <button className="w-full bg-white py-3 rounded-lg font-label text-sm font-bold shadow-sm border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors active:scale-95">Manage Plan</button>
                </div>
              </div>

              {/* Invoices Table */}
              <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-sm overflow-hidden border border-slate-100">
                <h5 className="label-text text-xs font-bold uppercase text-secondary mb-6">Archive of Invoices</h5>
                <div className="divide-y divide-outline-variant/20 border-b border-outline-variant/20 mb-6">
                  {[ 
                    { date: 'Sep 12, 2023', inv: 'INV-09822', amt: '$1,250.00' },
                    { date: 'Aug 12, 2023', inv: 'INV-09411', amt: '$1,250.00' },
                    { date: 'Jul 12, 2023', inv: 'INV-09105', amt: '$1,250.00' },
                  ].map((inv, idx) => (
                    <div key={idx} className="py-4 flex flex-wrap justify-between items-center group gap-4 hover:bg-slate-50 px-2 -mx-2 rounded transition-colors">
                      <div className="flex space-x-8">
                        <span className="font-body text-sm font-medium text-on-surface">{inv.date}</span>
                        <span className="font-body text-sm text-secondary">{inv.inv}</span>
                      </div>
                      <div className="flex items-center space-x-6">
                        <span className="font-body text-sm font-semibold text-on-surface">{inv.amt}</span>
                        <button className="text-primary hover:underline text-sm font-label font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Download</button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="text-secondary font-label text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">View All Archive</button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
