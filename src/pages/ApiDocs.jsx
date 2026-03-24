import React from 'react';

export default function ApiDocs() {
  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto animate-in fade-in zoom-in duration-300">
      {/* Hero Section */}
      <div className="mb-16 border-b border-outline-variant/15 pb-12">
        <span className="label-text text-tertiary font-bold tracking-widest uppercase text-xs mb-4 block">Developer Reference</span>
        <h1 className="text-5xl md:text-6xl font-headline text-on-surface leading-tight mb-6">The API Manuscript</h1>
        <p className="text-xl text-on-surface-variant font-body max-w-3xl leading-relaxed">
          Welcome to the Alexandria Intelligence interface. Our validator API provides high-fidelity email verification through archival deep-scanning and cryptographic validation. This manuscript outlines the protocols for integrating our intelligence into your ecosystem.
        </p>
      </div>

      {/* API Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Documentation */}
        <div className="lg:col-span-7 space-y-16">
          
          {/* Authentication Section */}
          <section id="authentication">
            <h2 className="text-3xl font-headline mb-6 text-on-surface">Authentication</h2>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Access to Alexandria is secured via Bearer tokens. All requests must be made over HTTPS to ensure the integrity of the validator's findings.
            </p>
            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/15">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary fill-icon">lock</span>
                <div>
                  <h4 className="font-bold text-on-surface label-text mb-1">Authorization Header</h4>
                  <code className="text-sm bg-surface-container-highest px-2 py-1 rounded text-primary font-mono">Authorization: Bearer YOUR_API_KEY</code>
                </div>
              </div>
            </div>
          </section>

          {/* Endpoint Detail: Validate */}
          <section id="validate-endpoint">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded label-text">GET</span>
              <code className="text-on-surface font-mono font-semibold">/v1/validate</code>
            </div>
            <h2 className="text-3xl font-headline mb-6 text-on-surface">Validate Email</h2>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              The core validator engine performs a multi-pass check including syntax analysis, DNS records (MX, SPF, DKIM), and SMTP handshakes to confirm mailbox existence without sending a message.
            </p>

            <h3 className="text-lg font-headline mb-4 border-b border-outline-variant/15 pb-2">Query Parameters</h3>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-12">
                <div className="w-32">
                  <code className="text-primary font-mono text-sm font-bold">email</code>
                  <div className="text-[10px] label-text text-tertiary font-bold uppercase">Required</div>
                </div>
                <div className="flex-1 text-on-surface-variant text-sm leading-relaxed">
                  The full email address you wish to validate. Must follow standard RFC 5322 formatting.
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-12">
                <div className="w-32">
                  <code className="text-primary font-mono text-sm font-bold">fast_mode</code>
                  <div className="text-[10px] label-text text-secondary font-bold uppercase">Optional</div>
                </div>
                <div className="flex-1 text-on-surface-variant text-sm leading-relaxed">
                  Boolean. If <code className="font-mono bg-surface-container px-1 rounded">true</code>, skips SMTP deep-check for millisecond responses. Defaults to <code className="font-mono bg-surface-container px-1 rounded">false</code>.
                </div>
              </div>
            </div>

            <h3 className="text-lg font-headline mt-12 mb-4 border-b border-outline-variant/15 pb-2">Intelligence Signals</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-surface-container-lowest rounded border border-outline-variant/10 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sm text-tertiary">verified</span>
                  <span className="label-text text-xs font-bold uppercase tracking-wider">Deliverability</span>
                </div>
                <p className="text-xs text-on-surface-variant">Confirmed receipt capability at the provider level.</p>
              </div>
              <div className="p-4 bg-surface-container-lowest rounded border border-outline-variant/10 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-sm text-tertiary">history_edu</span>
                  <span className="label-text text-xs font-bold uppercase tracking-wider">Archival Age</span>
                </div>
                <p className="text-xs text-on-surface-variant">Estimated domain maturity and historical reputation.</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Code Blocks */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            
            {/* cURL Block */}
            <div className="bg-[#0f172a] rounded-xl overflow-hidden shadow-xl lg:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] border border-slate-800">
              <div className="bg-[#1e293b] px-4 py-2 flex justify-between items-center border-b border-slate-700">
                <span className="text-xs font-mono text-slate-400">cURL Request</span>
                <button className="text-slate-400 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                </button>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300">
                <pre><code><span className="text-[#60a5fa]">curl</span> -X GET <span className="text-[#34d399]">"https://api.alexandria.io/v1/validate"</span> \
  -H <span className="text-[#34d399]">"Authorization: Bearer YOUR_API_KEY"</span> \
  -d <span className="text-[#34d399]">"email=archivist@alexandria.io"</span></code></pre>
              </div>
            </div>

            {/* JSON Response Block */}
            <div className="bg-[#0f172a] rounded-xl overflow-hidden shadow-xl lg:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)] border border-slate-800">
              <div className="bg-[#1e293b] px-4 py-2 flex justify-between items-center border-b border-slate-700">
                <span className="text-xs font-mono text-slate-400">JSON Response</span>
                <span className="text-[10px] text-[#34d399] font-bold px-2 py-0.5 rounded border border-[#34d399]/30 bg-[#34d399]/10">200 OK</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto max-h-[500px] text-slate-300">
<pre><code>{`{
  `}<span className="text-[#60a5fa]">"status"</span>{`: `}<span className="text-[#34d399]">"valid"</span>{`,
  `}<span className="text-[#60a5fa]">"data"</span>{`: {
    `}<span className="text-[#60a5fa]">"email"</span>{`: `}<span className="text-[#34d399]">"archivist@alexandria.io"</span>{`,
    `}<span className="text-[#60a5fa]">"score"</span>{`: `}<span className="text-[#fbbf24]">0.98</span>{`,
    `}<span className="text-[#60a5fa]">"flags"</span>{`: {
      `}<span className="text-[#60a5fa]">"is_disposable"</span>{`: `}<span className="text-[#fb923c]">false</span>{`,
      `}<span className="text-[#60a5fa]">"is_role_based"</span>{`: `}<span className="text-[#fb923c]">true</span>{`,
      `}<span className="text-[#60a5fa]">"mx_found"</span>{`: `}<span className="text-[#fb923c]">true</span>{`,
      `}<span className="text-[#60a5fa]">"smtp_check"</span>{`: `}<span className="text-[#fb923c]">true</span>{`
    },
    `}<span className="text-[#60a5fa]">"metadata"</span>{`: {
      `}<span className="text-[#60a5fa]">"provider"</span>{`: `}<span className="text-[#34d399]">"Google Workspace"</span>{`,
      `}<span className="text-[#60a5fa]">"region"</span>{`: `}<span className="text-[#34d399]">"us-east-1"</span>{`,
      `}<span className="text-[#60a5fa]">"latency_ms"</span>{`: `}<span className="text-[#fbbf24]">142</span>{`
    }
  },
  `}<span className="text-[#60a5fa]">"curated_at"</span>{`: `}<span className="text-[#34d399]">"2023-10-24T14:30:00Z"</span>{`
}`}</code></pre>
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="bg-gradient-to-br from-primary to-primary-container p-6 rounded-xl text-white shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-8xl">code</span>
              </div>
              <div className="relative z-10">
                <h4 className="font-headline text-lg mb-2">Need a custom manuscript?</h4>
                <p className="text-sm text-on-primary-container mb-4 leading-relaxed">Enterprise curators get access to dedicated validation endpoints and higher throughput.</p>
                <button className="w-full py-2 bg-white text-primary font-bold label-text rounded-lg hover:bg-surface-container-low transition-colors active:scale-95 shadow-sm">Contact Archivist</button>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* Footer / Editorial Note */}
      <footer className="mt-32 pt-12 border-t border-outline-variant/20 grid grid-cols-1 md:grid-cols-3 gap-8 text-on-surface-variant text-sm">
        <div>
          <p className="font-headline italic mb-4">"Knowledge is a treasure, but practice is the key to it."</p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined">book</span>
            <span className="material-symbols-outlined">terminal</span>
            <span className="material-symbols-outlined">security</span>
          </div>
        </div>
        <div className="space-y-4">
          <p className="font-bold text-on-surface label-text uppercase text-xs tracking-widest">Resources</p>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-primary transition-colors">SDK Libraries</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Rate Limits</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Error Codes</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <p className="font-bold text-on-surface label-text uppercase text-xs tracking-widest">Legal Artifacts</p>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-primary transition-colors">Data Privacy Charter</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">API Terms of Service</a></li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
