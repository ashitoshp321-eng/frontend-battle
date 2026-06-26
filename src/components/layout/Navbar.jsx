import React, { useState, useEffect } from 'react';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll height to add subtle glass border/background darkening
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  console.log('[RENDER] Navbar rendered (should only run once on load)');

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Capabilities', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-6 py-4 transition-all duration-300">
      <nav 
        className={`mx-auto max-w-7xl rounded-full transition-all duration-300 flex items-center justify-between px-6 py-2.5 ${
          scrolled 
            ? 'glass-panel shadow-premium bg-oceanic-noir-dark/85' 
            : 'bg-transparent border border-transparent'
        }`}
        aria-label="Main Navigation"
      >
        {/* Brand Logo */}
        <a 
          href="#" 
          className="flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-forsythia"
        >
          {/* SVG Abstract Logo Mark */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forsythia to-deep-saffron flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-oceanic-noir font-bold" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="font-mono text-lg font-bold tracking-tight text-white group-hover:text-forsythia transition-colors duration-200">
            Nexus<span className="text-forsythia">Flow</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-xs font-semibold text-mystic-mint/70 hover:text-white uppercase tracking-wider transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-forsythia"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#pricing"
            className="px-5 py-2 rounded-full font-mono text-xs font-semibold border border-mystic-mint/25 text-mystic-mint hover:border-white hover:bg-white/5 transition-all duration-200"
          >
            Pricing
          </a>
          <button
            type="button"
            className="px-5 py-2 rounded-full bg-forsythia text-oceanic-noir font-mono text-xs font-semibold hover:bg-white hover:scale-102 transition-all duration-200 shadow-md shadow-forsythia/10"
          >
            Console
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle main menu"
          className="md:hidden p-2 rounded-lg text-mystic-mint hover:text-white focus-visible:outline-2 focus-visible:outline-forsythia"
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Drawer Dropdown Menu */}
      <div 
        className={`md:hidden absolute top-20 inset-x-6 rounded-2xl glass-panel bg-oceanic-noir-dark/95 shadow-premium overflow-hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'max-h-96 opacity-100 border border-glass-border' : 'max-h-0 opacity-0 pointer-events-none border-transparent'
        }`}
      >
        <ul className="flex flex-col p-6 gap-5" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMobileMenu}
                className="block font-mono text-sm font-semibold text-mystic-mint/80 hover:text-forsythia uppercase tracking-wider transition-colors duration-150"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="border-t border-glass-border pt-4 flex flex-col gap-3">
            <a
              href="#pricing"
              onClick={closeMobileMenu}
              className="w-full text-center py-2.5 rounded-xl border border-mystic-mint/25 text-mystic-mint font-mono text-xs font-semibold hover:border-white"
            >
              Check Pricing
            </a>
            <button
              type="button"
              onClick={closeMobileMenu}
              className="w-full text-center py-2.5 rounded-xl bg-forsythia text-oceanic-noir font-mono text-xs font-semibold hover:bg-white"
            >
              Open Console
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default React.memo(Navbar);
