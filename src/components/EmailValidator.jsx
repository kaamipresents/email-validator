import React, { useState } from 'react';
import ResultDashboard from './ResultDashboard';

const validateEmailFormatRegex = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

export default function EmailValidator() {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleValidate = async (e) => {
    if (e) e.preventDefault();
    const trimmed = email.trim();

    // 1. Client-side Syntax Check
    if (!validateEmailFormatRegex(trimmed)) {
      setErrorMsg('Invalid email format');
      return;
    }
    
    // Reset UI before fetch
    setErrorMsg('');
    setResult(null);
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: trimmed }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Validation server error');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Error communicating with validation server');
    } finally {
      setIsLoading(false);
    }
  };

  const isIdleAndNotError = !isLoading && !errorMsg;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Hero / Search Section */}
      <div className="text-center mb-16">
        <h1 className="font-headline text-5xl text-on-surface mb-4 leading-tight">Validate with Authority.</h1>
        <p className="font-body text-secondary text-lg max-w-2xl mx-auto">
          Deep-inspect email deliverability, syntax, and risk factors using our curated verification engine.
        </p>
        
        <div className="mt-10 relative max-w-2xl mx-auto">
          <form 
            onSubmit={handleValidate} 
            className={`group relative flex items-center p-2 bg-surface-container-lowest rounded-full shadow-sm hover:shadow-md transition-shadow duration-300 ring-1 ${errorMsg ? 'ring-error' : 'ring-outline-variant/15 focus-within:ring-primary/40'}`}
          >
            <span className="material-symbols-outlined ml-4 text-outline">alternate_email</span>
            <input 
              type="email"
              placeholder="Enter email address for validation..."
              required
              className="w-full bg-transparent border-none focus:ring-0 outline-none px-4 py-3 text-lg font-body placeholder:text-outline/60"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMsg) setErrorMsg(''); // Clear error on typing
              }}
            />
            <button 
              type="submit"
              disabled={isLoading}
              className={`bg-gradient-to-r from-primary to-primary-container text-white px-8 py-3 rounded-full font-bold transition-all duration-150 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 active:scale-95'}`}
            >
              {isLoading ? 'Validating...' : 'Validate'}
            </button>
          </form>
          {errorMsg && (
            <p className="absolute left-6 -bottom-8 text-error text-sm font-label flex items-center gap-1 animate-in slide-in-from-top-2 duration-200">
              <span className="material-symbols-outlined text-[16px]">error</span> {errorMsg}
            </p>
          )}
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            <div className="h-32 bg-surface-container-high rounded-xl"></div>
            <div className="h-32 bg-surface-container-high rounded-xl"></div>
            <div className="h-32 bg-surface-container-high rounded-xl"></div>
            <div className="h-48 col-span-full bg-surface-container-high rounded-xl"></div>
          </div>
        </div>
      )}

      {/* Result Dashboard */}
      {!isLoading && result && (
        <ResultDashboard result={result} />
      )}
    </div>
  );
}
