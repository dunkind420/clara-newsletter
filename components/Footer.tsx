import React, { useState } from 'react';
import PrivacyModal from './PrivacyModal';

const Footer: React.FC = () => {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#030712] border-t border-white/5 py-16">
        <div className="container mx-auto px-4">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold tracking-tight text-white">
                  Clara<span className="text-brand-500">Insights</span>
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                The weekly intelligence briefing for healthcare leaders. Never miss a trend. Never lose revenue.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://twitter.com/clara-insights"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-brand-400 transition-colors"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/clara-insights"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-brand-400 transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#features" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Why Clara?
                  </a>
                </li>
                <li>
                  <a href="#data" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Impact Data
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Testimonials
                  </a>
                </li>
                <li>
                  <a href="#sample" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Live Preview
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-white font-semibold mb-4">Resources</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#past-issues" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Past Issues
                  </a>
                </li>
                <li>
                  <a href="#subscribe" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Subscribe
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@clara-insights.com" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-400 hover:text-white transition-colors text-sm">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => setPrivacyModalOpen(true)}
                    className="text-slate-400 hover:text-white transition-colors text-sm text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <a href="#terms" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#cookies" className="text-slate-400 hover:text-white transition-colors text-sm">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#gdpr" className="text-slate-400 hover:text-white transition-colors text-sm">
                    GDPR Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-slate-500 text-center md:text-left">
              &copy; {new Date().getFullYear()} CLARA Insights. All rights reserved.
            </div>
            <div className="text-sm text-slate-500 text-center md:text-right">
              Made with care for healthcare professionals
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={privacyModalOpen} onClose={() => setPrivacyModalOpen(false)} />
    </>
  );
};

export default Footer;