import React from 'react';

export default function BulkCheck() {
  return (
    <div className="max-w-6xl mx-auto px-10 py-12 animate-in fade-in zoom-in duration-300">
      {/* Hero Header */}
      <div className="mb-12">
        <h2 className="font-headline text-5xl text-on-surface tracking-tight mb-4">Validate At Scale</h2>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Upload your archival databases for deep verification. Our algorithmic engine cleanses records, 
          ensuring maximum deliverability and reputation integrity.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Upload Zone */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-full p-1 border-slate-100 transition-all shadow-sm">
          <div className="border-2 border-dashed border-outline-variant/30 rounded-[3rem] h-[420px] flex flex-col items-center justify-center bg-white group hover:bg-slate-50 transition-colors cursor-pointer p-12 text-center">
            <div className="mb-6 h-20 w-20 rounded-full bg-primary-fixed flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-4xl fill-icon">cloud_upload</span>
            </div>
            <h3 className="font-headline text-3xl mb-3 text-on-surface">Upload Your Database</h3>
            <p className="font-body text-on-surface-variant max-w-xs mb-8">
              Drag and drop your CSV or TXT files here. Optimized for lists up to 500k records.
            </p>
            <div className="flex bg-primary/5 items-center p-2 rounded-full space-x-4">
              <button className="px-8 py-3 bg-primary text-white rounded-full font-label text-sm font-medium active:scale-95 transition-transform hover:bg-opacity-90">
                Browse Files
              </button>
              <span className="text-secondary font-label text-xs pr-4">Supported: .csv, .txt, .xlsx</span>
            </div>
          </div>
        </div>
        
        {/* Stats/Curator Card */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-tertiary-fixed/30 rounded-[3rem] p-10 h-full flex flex-col shadow-sm">
            <span className="font-label text-xs font-semibold text-tertiary tracking-widest uppercase mb-4">Curator's Note</span>
            <p className="font-headline text-xl italic text-on-tertiary-fixed leading-relaxed">
              "Clean data is the foundation of high-authority communication. Our engine employs over 40 syntax and MX record checks."
            </p>
            
            <div className="mt-auto pt-8 border-t border-tertiary-container/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-label text-tertiary-fixed-variant">Usage Balance</span>
                <span className="text-xs font-label font-bold text-tertiary-fixed-variant">12,402 / 50,000</span>
              </div>
              <div className="w-full bg-tertiary-container/20 h-1.5 rounded-full overflow-hidden">
                <div className="bg-tertiary h-full w-[24%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Table Area */}
        <div className="col-span-12 bg-white rounded-3xl p-10 shadow-sm border border-slate-100">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h4 className="font-headline text-2xl mb-2 text-on-surface">Ready to Process</h4>
              <p className="font-body text-sm text-on-surface-variant">A preview of your current queue based on the latest import.</p>
            </div>
            <button className="group flex items-center text-primary font-label text-sm font-semibold hover:opacity-80 transition-opacity">
              Start Bulk Validation
              <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left border-b border-slate-100">
                  <th className="pb-4 font-label text-xs font-bold text-secondary tracking-widest uppercase">Email Address</th>
                  <th className="pb-4 font-label text-xs font-bold text-secondary tracking-widest uppercase">Import Date</th>
                  <th className="pb-4 font-label text-xs font-bold text-secondary tracking-widest uppercase">Status</th>
                  <th className="pb-4 font-label text-xs font-bold text-secondary tracking-widest uppercase text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { email: 'arthur.clarke@lexington.com', date: 'Oct 24, 2023' },
                  { email: 'beatrice.vance@archive.org', date: 'Oct 24, 2023' },
                  { email: 'charlie.root@dev-null.net', date: 'Oct 23, 2023' }
                ].map((item, idx) => (
                  <tr key={idx} className="group hover:bg-slate-50 transition-colors">
                    <td className="py-5">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-secondary mr-3">
                          <span className="material-symbols-outlined text-sm">mail</span>
                        </div>
                        <span className="font-body text-sm text-on-surface font-medium">{item.email}</span>
                      </div>
                    </td>
                    <td className="py-5 font-body text-sm text-on-surface-variant">{item.date}</td>
                    <td className="py-5">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-[10px] font-bold tracking-tight uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2"></span>
                        Queued
                      </span>
                    </td>
                    <td className="py-5 text-right">
                      <button className="text-secondary hover:text-error transition-colors">
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Information Grid */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          <div className="bg-surface-container-low p-8 rounded-3xl">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">security</span>
            <h5 className="font-headline text-lg mb-2 text-on-surface">GDPR Compliant</h5>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">Files are encrypted during transit and automatically purged after 48 hours of inactivity.</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-3xl">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">speed</span>
            <h5 className="font-headline text-lg mb-2 text-on-surface">Asynchronous Engine</h5>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">Process millions of emails without locking your browser. Get notified once the report is ready.</p>
          </div>
          <div className="bg-surface-container-low p-8 rounded-3xl">
            <span className="material-symbols-outlined text-primary mb-4 text-3xl">auto_awesome</span>
            <h5 className="font-headline text-lg mb-2 text-on-surface">Smart Deduction</h5>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">Automatic duplicate removal and syntax correction suggestions included in every bulk run.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
