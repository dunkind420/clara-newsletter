import React, { useState } from 'react';
import { subscribeToNewsletter } from '../services/emailService';

type SubscriptionStatus = 'idle' | 'loading' | 'success' | 'error';

const Hero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SubscriptionStatus>('idle');
  const [error, setError] = useState<string>('');

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setStatus('loading');

    try {
      const result = await subscribeToNewsletter(email);

      if (result.success) {
        setStatus('success');
        setEmail('');
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setError(result.error || 'Something went wrong. Please try again.');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      setStatus('error');
      setError('Something went wrong. Please try again.');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <section className="relative overflow-hidden pt-20 pb-20 md:pt-32 lg:pt-40">
      {/* Background Glow Effects matching the screenshot */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Left Glow */}
        <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[128px]" />
        {/* Right Glow */}
        <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px]" />
        {/* Center Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-900/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Pill Badge */}
        <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-300 mb-8 backdrop-blur-sm">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9v8l10-12h-9l9-8z"/></svg>
          The Future of Practice Growth Automation
        </div>
        
        {/* Main Heading */}
        <h1 className="font-sans text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 max-w-5xl mx-auto leading-[1.1]">
          Never Miss a Trend. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-purple-500">
            Never Lose Revenue.
          </span>
        </h1>
        
        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          The weekly intelligence briefing for healthcare leaders. Discover how Voice AI is reclaiming 20 hours a week per provider and automating the front desk.
        </p>

        {/* Subscribe Form */}
        <div id="subscribe" className="max-w-lg mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-[#0B1121] rounded-xl p-2 border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2" aria-label="Newsletter subscription form">
              <div className="flex-1">
                <label htmlFor="email-input" className="sr-only">Email address</label>
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="doctor@clinic.com"
                  className={`w-full bg-transparent px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none ${
                    error ? 'border-b border-red-500' : ''
                  }`}
                  disabled={status === 'loading'}
                  aria-invalid={!!error}
                  aria-describedby={error ? 'email-error' : undefined}
                  data-analytics="email-input"
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-base font-medium text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-[#0B1121] disabled:opacity-50 disabled:cursor-not-allowed"
                data-analytics="subscribe-button-click"
              >
                {status === 'loading' && (
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {status === 'success' ? '✓ Welcome!' : status === 'loading' ? 'Subscribing...' : 'Subscribe Free'}
              </button>
            </form>
            {error && (
              <p id="email-error" className="text-red-400 text-sm mt-2 px-2" role="alert">
                {error}
              </p>
            )}
            {status === 'success' && (
              <p className="text-green-400 text-sm mt-2 px-2" role="status">
                Success! Check your email to confirm your subscription.
              </p>
            )}
          </div>
          <p className="mt-4 text-xs text-slate-500 uppercase tracking-widest font-medium text-center">
            Trusted by 15,000+ Providers Nationwide
          </p>
        </div>
      </div>
      
      {/* Decorative 'Side Frame' elements hinting at the phone visuals in the screenshot */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
};

export default Hero;