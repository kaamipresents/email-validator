import React from 'react';

const themes = {
  valid: {
    border: 'border-emerald-500',
    bg: 'bg-emerald-50',
    icon: 'verified',
    iconColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-700',
    label: 'Valid'
  },
  risky: {
    border: 'border-amber-500',
    bg: 'bg-amber-50',
    icon: 'warning',
    iconColor: 'text-amber-600',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-700',
    label: 'Risky'
  },
  invalid: {
    border: 'border-error',
    bg: 'bg-red-50',
    icon: 'error',
    iconColor: 'text-error',
    badgeBg: 'bg-red-100',
    badgeText: 'text-error',
    label: 'Invalid'
  },
  unknown: {
    border: 'border-slate-500',
    bg: 'bg-slate-50',
    icon: 'help',
    iconColor: 'text-slate-600',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    label: 'Unknown'
  }
};

const StatusBadge = ({ isActive, activeText, inactiveText, riskyTheme }) => {
  const bg = isActive 
    ? (riskyTheme ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-error')
    : 'bg-emerald-100 text-emerald-700';
  
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${bg}`}>
      {isActive ? activeText : inactiveText}
    </span>
  );
};

export default function ResultDashboard({ result }) {
  if (!result) return null;

  const theme = themes[result.status];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in duration-300">
      {/* Main Status Card */}
      <div className={`p-8 rounded-2xl bg-white border-b-4 ${theme.border} shadow-sm flex flex-col md:flex-row justify-between items-center gap-6`}>
        <div className="flex items-center gap-6">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center ${theme.bg} ${theme.iconColor}`}>
            <span className="material-symbols-outlined text-4xl fill-icon">{theme.icon}</span>
          </div>
          <div>
            <p className="font-label text-xs uppercase tracking-widest text-secondary mb-1">Result for</p>
            <h2 className="font-headline text-3xl text-on-surface break-all">{result.email}</h2>
            <div className={`inline-flex items-center px-3 py-1 mt-2 rounded-full text-xs font-bold uppercase tracking-wider ${theme.badgeBg} ${theme.badgeText}`}>
              {theme.label}
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container text-on-surface-variant rounded-lg text-sm font-bold hover:bg-surface-variant transition-colors">
            <span className="material-symbols-outlined text-lg">download</span> Export PDF
          </button>
        </div>
      </div>

      {/* Bento Grid of Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Syntax */}
        <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="material-symbols-outlined text-primary">code</span>
            <span className={`w-2 h-2 rounded-full ${result.valid_format ? 'bg-emerald-500' : 'bg-error'}`}></span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-label text-secondary uppercase">Syntax Check</p>
            <p className="font-bold text-on-surface">{result.valid_format ? 'Valid Format' : 'Malformed'}</p>
          </div>
        </div>
        
        {/* Domain */}
        <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="material-symbols-outlined text-primary">dns</span>
            <span className={`w-2 h-2 rounded-full ${result.domain_exists ? 'bg-emerald-500' : 'bg-error'}`}></span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-label text-secondary uppercase">Domain Check</p>
            <p className="font-bold text-on-surface">{result.domain_exists ? 'Active Domain' : 'DNS Resolution Failed'}</p>
          </div>
        </div>

        {/* MX Records */}
        <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="material-symbols-outlined text-primary">mail</span>
            <span className={`w-2 h-2 rounded-full ${result.mx_records ? 'bg-emerald-500' : 'bg-error'}`}></span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-label text-secondary uppercase">MX Records</p>
            <p className="font-bold text-on-surface">{result.mx_records ? 'Records Found' : 'No MX Found'}</p>
          </div>
        </div>

        {/* SMTP */}
        <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="material-symbols-outlined text-primary">sync_alt</span>
            <span className={`w-2 h-2 rounded-full ${result.smtp_check ? 'bg-emerald-500' : 'bg-error'}`}></span>
          </div>
          <div className="mt-4">
            <p className="text-xs font-label text-secondary uppercase">SMTP Server</p>
            <p className="font-bold text-on-surface">{result.smtp_check ? 'Server Reachable' : 'SMTP Connection Failed'}</p>
          </div>
        </div>
      </div>

      {/* Deep Analysis Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-headline text-2xl">Risk Assessment</h3>
          <div className="bg-surface-container-low rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high/50 border-b border-outline-variant/20">
                  <th className="px-6 py-4 text-xs font-label uppercase tracking-widest text-secondary">Check Category</th>
                  <th className="px-6 py-4 text-xs font-label uppercase tracking-widest text-secondary">Details</th>
                  <th className="px-6 py-4 text-xs font-label uppercase tracking-widest text-secondary text-right">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                <tr>
                  <td className="px-6 py-4 font-bold text-sm">Disposable Email</td>
                  <td className="px-6 py-4 text-sm text-secondary">Checks if the email is from a temporary provider.</td>
                  <td className="px-6 py-4 text-right">
                    <StatusBadge isActive={result.disposable} activeText="Disposable" inactiveText="None" riskyTheme={false} />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold text-sm">Role-based Check</td>
                  <td className="px-6 py-4 text-sm text-secondary">Identifies info@, support@, admin@ accounts.</td>
                  <td className="px-6 py-4 text-right">
                    <StatusBadge isActive={result.role_based} activeText="System Role" inactiveText="Personal" riskyTheme={true} />
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold text-sm">Catch-all Status</td>
                  <td className="px-6 py-4 text-sm text-secondary">Verifies if domain accepts all incoming mail.</td>
                  <td className="px-6 py-4 text-right">
                    <StatusBadge isActive={result.catch_all} activeText="Catch-All Active" inactiveText="Discrete" riskyTheme={true} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-headline text-2xl">Visual Archive</h3>
          <div className="rounded-2xl overflow-hidden shadow-sm h-64 relative group">
            <img 
              alt="Validation aesthetics" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCv-WiqcoAEO16tYKiHJyP60wyb11yzCw7tVYtZlpSQlYylerQ4Pgh3WG_kisoQcWaslKrczP3sqz319Y96dea1OrKmLiIaKFR1gpjRwzAd5fVSwoBSKO7oNiXY-HBAnl7yNIRHmqCSHQ7Ea9XvzZ9bAXUbPTuc0Pgfgl3Z4GmAUxr3hgkFq56_KtydDefMPPF1utstYPWm8wNAVkmJu2eZtafsPdLG6aXPSCirMciuu3A1WLAEBCqnN2053WOg54TQYHvPc-F"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-6">
              <p className="text-white text-xs font-label leading-relaxed">Verification sequence completed using Alexandria Core v4.2.0 archival algorithms.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
