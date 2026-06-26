import React, { useState } from 'react';

function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  console.log('[RENDER] Footer rendered (should only run once on load)');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }
    
    setStatus('loading');
    
    // Simulate API registration delay
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <footer className="border-t border-glass-border bg-oceanic-noir-dark text-mystic-mint/60 font-sans" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24">
        {/* Top segment: Brand and Newsletter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-glass-border/30">
          {/* Logo & Description */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#" className="flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-forsythia w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forsythia to-deep-saffron flex items-center justify-center shadow-md">
                <svg className="w-5 h-5 text-oceanic-noir" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
                  <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="font-mono text-lg font-bold tracking-tight text-white">
                Nexus<span className="text-forsythia">Flow</span>
              </span>
            </a>
            
            <p className="text-sm text-mystic-mint/70 max-w-sm leading-relaxed">
              Automating enterprise data streams with sub-millisecond AI sandboxes. Connect, compile, and scale your databases with zero data retention.
            </p>
          </div>

          {/* Newsletter Input Form */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-mono font-bold text-sm text-white uppercase tracking-wider">
              Subscribe to Automation Disruption
            </h3>
            <p className="text-sm text-mystic-mint/65 max-w-lg leading-normal">
              Get our monthly briefing on automated data pipelines, schema self-healing patterns, and private VPC deployment strategies.
            </p>
            
            <form onSubmit={handleSubscribe} className="max-w-md" noValidate>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter engineering email..."
                    aria-label="Engineering email address"
                    required
                    disabled={status === 'success'}
                    className={`w-full px-4 py-3 rounded-xl bg-oceanic-noir border font-mono text-xs text-white focus:outline-none transition-all duration-200 ${
                      status === 'error' 
                        ? 'border-deep-saffron focus:border-deep-saffron' 
                        : 'border-glass-border focus:border-forsythia focus:ring-1 focus:ring-forsythia'
                    }`}
                  />
                  {status === 'error' && (
                    <p className="absolute left-0 -bottom-5 text-[10px] font-mono text-deep-saffron">
                      Please enter a valid email address.
                    </p>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="px-6 py-3 rounded-xl bg-forsythia text-oceanic-noir font-mono text-xs font-bold uppercase tracking-wider hover:bg-white active:scale-95 transition-all duration-150 shrink-0 flex items-center justify-center gap-1.5"
                >
                  {status === 'loading' ? (
                    <span className="w-4 h-4 border-2 border-oceanic-noir border-t-transparent rounded-full animate-spin" />
                  ) : status === 'success' ? (
                    'Subscribed'
                  ) : (
                    'Subscribe'
                  )}
                </button>
              </div>
            </form>

            {status === 'success' && (
              <p className="text-xs font-mono text-[#D9E8E2] flex items-center gap-2 animate-pulse mt-2">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
                Secure subscription completed! Welcome to the loop.
              </p>
            )}
          </div>
        </div>

        {/* Middle segment: Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 text-sm">
          <div className="space-y-4">
            <h4 className="font-mono font-bold text-xs text-white uppercase tracking-widest">Capabilities</h4>
            <ul className="space-y-3" role="list">
              <li><a href="#features" className="hover:text-white transition-colors duration-150">Log Ingestion</a></li>
              <li><a href="#features" className="hover:text-white transition-colors duration-150">Self-Healing</a></li>
              <li><a href="#features" className="hover:text-white transition-colors duration-150">Integrations</a></li>
              <li><a href="#features" className="hover:text-white transition-colors duration-150">Sandboxes</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-mono font-bold text-xs text-white uppercase tracking-widest">Resources</h4>
            <ul className="space-y-3" role="list">
              <li><a href="#pricing" className="hover:text-white transition-colors duration-150">Pricing Plans</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">System Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Changelog</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono font-bold text-xs text-white uppercase tracking-widest">Legal</h4>
            <ul className="space-y-3" role="list">
              <li><a href="#" className="hover:text-white transition-colors duration-150">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">SOC-2 Compliance</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">GDPR / HIPAA</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono font-bold text-xs text-white uppercase tracking-widest">Developer Network</h4>
            <ul className="space-y-3" role="list">
              <li><a href="https://github.com" className="hover:text-white transition-colors duration-150" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://x.com" className="hover:text-white transition-colors duration-150" target="_blank" rel="noreferrer">X.com</a></li>
              <li><a href="https://discord.com" className="hover:text-white transition-colors duration-150" target="_blank" rel="noreferrer">Discord Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-150">Slack Integration</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom segment: Copyright and Compliance */}
        <div className="border-t border-glass-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© {new Date().getFullYear()} NexusFlow Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-forsythia/75">
              <span className="w-1.5 h-1.5 rounded-full bg-forsythia animate-pulse" />
              All Systems Operational
            </span>
            <span>v1.4.0-Stable</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
