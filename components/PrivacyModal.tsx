import React from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="bg-[#0B1121] border border-white/10 rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[#0B1121] border-b border-white/10 px-8 py-6 flex items-center justify-between">
          <h2 id="privacy-modal-title" className="text-2xl font-bold text-white">
            Privacy Policy
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-8 py-6 prose prose-invert prose-slate max-w-none">
          <p className="text-slate-400 text-sm mb-6">
            Last updated: November 24, 2025
          </p>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h3>
            <p className="text-slate-300 leading-relaxed">
              When you subscribe to CLARA Insights, we collect your email address. We may also collect information about how you interact with our emails, such as open rates and click-through rates, to improve our content.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h3>
            <p className="text-slate-300 leading-relaxed mb-3">
              We use your email address to:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>Send you our weekly newsletter every Tuesday</li>
              <li>Notify you of important updates or changes to our service</li>
              <li>Analyze engagement to improve content quality</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">3. Data Sharing</h3>
            <p className="text-slate-300 leading-relaxed">
              We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our newsletter (such as email service providers), but only to the extent necessary to provide our services.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">4. Data Security</h3>
            <p className="text-slate-300 leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">5. Your Rights</h3>
            <p className="text-slate-300 leading-relaxed mb-3">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Unsubscribe from our newsletter at any time</li>
              <li>Object to processing of your personal information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">6. Cookies and Tracking</h3>
            <p className="text-slate-300 leading-relaxed">
              We may use cookies and similar tracking technologies to analyze trends, administer the website, and gather demographic information. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">7. Children's Privacy</h3>
            <p className="text-slate-300 leading-relaxed">
              Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">8. Changes to This Policy</h3>
            <p className="text-slate-300 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify subscribers of any material changes by email or through a notice on our website.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">9. Contact Us</h3>
            <p className="text-slate-300 leading-relaxed">
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us at:
            </p>
            <p className="text-brand-400 mt-2">
              privacy@clara-insights.com
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">10. GDPR Compliance</h3>
            <p className="text-slate-300 leading-relaxed">
              If you are located in the European Economic Area (EEA), we process your personal data based on your consent when you subscribe to our newsletter. You may withdraw this consent at any time by unsubscribing.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[#0B1121] border-t border-white/10 px-8 py-4">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyModal;
