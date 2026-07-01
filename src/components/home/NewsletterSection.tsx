'use client';

import { useState } from 'react';
import { Mail, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage('Thank you! You have successfully subscribed to our weekly specials.');
        setEmail('');
      } else {
        setStatus('error');
        setMessage('This email might already be subscribed. Please try again.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please check your connection and try again.');
    }
  };

  return (
    <section className="py-16 md:py-24 bg-brand-surface relative overflow-hidden border-t border-brand-primary-90" id="newsletter">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-4xl relative z-10">
        <div className="bg-brand-primary-90/30 rounded-md border border-brand-primary-90 p-6 sm:p-8 md:p-16 text-center">
          
          <div className="inline-flex items-center space-x-2 text-brand-secondary mb-4 md:mb-6 font-sans">
            <Sparkles size={16} />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Weekly Newsletter</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-brand-neutral font-bold tracking-tight mb-3 md:mb-4">
            Stay Fresh—Get Weekly Specials.
          </h2>
          
          <p className="text-brand-neutral/70 text-sm md:text-base max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed font-sans">
            Subscribe to receive updates on fresh weekly cuts, exclusive discounts, cooking tutorials, and our master butchers&apos; top tips.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-brand-neutral/40">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  disabled={status === 'loading' || status === 'success'}
                  className="w-full pl-11 pr-4 py-4 rounded-sm bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none text-brand-neutral text-sm transition-all placeholder-brand-neutral/35 focus:ring-1 focus:ring-brand-primary"
                />
              </div>
              
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="sm:w-auto px-8 py-4 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-sm uppercase tracking-wider rounded-sm shadow-sm transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01]"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <span>Subscribe</span>
                )}
              </button>
            </div>

            {/* Status Message */}
            {message && (
              <div className={`mt-6 text-sm flex items-center justify-center space-x-2 ${
                status === 'success' ? 'text-brand-tertiary' : 'text-brand-error'
              }`}>
                {status === 'success' && <CheckCircle2 size={16} />}
                <span className="font-semibold">{message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
