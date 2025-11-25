import React, { useState } from 'react';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#030712]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity">
            Clara<span className="text-brand-500">Insights</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300" aria-label="Main navigation">
          <a href="#features" className="hover:text-white transition-colors">Why Clara?</a>
          <a href="#data" className="hover:text-white transition-colors">Impact Data</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
          <a href="#sample" className="hover:text-white transition-colors">Live Preview</a>
        </nav>

        {/* Desktop CTA */}
        <a
          href="#subscribe"
          className="hidden md:inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-2 text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-[#030712]"
          data-analytics="header-cta-click"
        >
          Get Started
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#030712]/95 backdrop-blur-md">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4" aria-label="Mobile navigation">
            <a
              href="#features"
              onClick={handleNavClick}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors py-2"
            >
              Why Clara?
            </a>
            <a
              href="#data"
              onClick={handleNavClick}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors py-2"
            >
              Impact Data
            </a>
            <a
              href="#testimonials"
              onClick={handleNavClick}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors py-2"
            >
              Testimonials
            </a>
            <a
              href="#sample"
              onClick={handleNavClick}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors py-2"
            >
              Live Preview
            </a>
            <a
              href="#subscribe"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-base font-medium text-white transition-all hover:bg-white/10 hover:border-white/40 mt-2"
              data-analytics="mobile-header-cta-click"
            >
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;