import React from 'react';

export default function Help() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 animate-in fade-in zoom-in duration-300">
      <div className="text-center mb-16">
        <span className="material-symbols-outlined text-primary text-6xl mb-6 fill-icon">help_center</span>
        <h1 className="font-headline text-5xl text-on-surface mb-4">Curator Assistance</h1>
        <p className="font-body text-secondary text-lg max-w-2xl mx-auto">
          Need help navigating the Alexandria Validator? Browse our frequently asked questions or contact the archive team.
        </p>
      </div>

      <div className="space-y-6">
        {[
          { q: 'How does the Alexandria algorithm verify an email?', a: 'We use a proprietary multi-layer check: First, syntax validation based on strict RFC standards. Second, deep domain checks including MX and SMTP records to ensure deliverability without triggering false spam flags.' },
          { q: 'What makes an email "Risky"?', a: 'Emails flagged as risky are often catch-all domains, role-based accounts (like admin@ or info@), or temporary/disposable providers that technically exist but frequently bounce or have low engagement.' },
          { q: 'How secure is the Bulk Upload feature?', a: 'All data is AES-256 encrypted during transit and at rest. Your uploaded lists are completely isolated and are automatically purged from our servers 48 hours after the validation job concludes.' }
        ].map((faq, idx) => (
          <div key={idx} className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <h3 className="font-headline text-xl text-on-surface mb-3 flex items-start gap-3">
              <span className="text-primary mt-1 text-sm material-symbols-outlined">psychology_alt</span>
              {faq.q}
            </h3>
            <p className="font-body text-secondary leading-relaxed pl-8">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gradient-to-r from-surface-container-low to-surface-container-lowest p-10 rounded-3xl border border-primary/10 text-center">
        <h3 className="font-headline text-2xl mb-4">Still need answers?</h3>
        <p className="font-body text-secondary mb-8 max-w-lg mx-auto">
          Our specialized archivists are available to guide you through complex validation scenarios and API integrations.
        </p>
        <button className="bg-primary text-white px-8 py-3 rounded-xl font-label font-bold shadow-md hover:shadow-lg hover:bg-opacity-90 active:scale-95 transition-all">
          Contact Support
        </button>
      </div>
    </div>
  );
}
