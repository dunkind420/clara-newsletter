import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How often is CLARA Insights published?",
    answer: "CLARA Insights is published every Tuesday morning at 7:00 AM EST. You'll receive actionable healthcare insights to start your week informed and ahead of the curve."
  },
  {
    question: "Is the newsletter really free?",
    answer: "Yes! CLARA Insights is completely free for all healthcare professionals. No hidden fees, no credit card required. We believe in democratizing access to cutting-edge healthcare AI insights."
  },
  {
    question: "Who writes CLARA Insights?",
    answer: "Our content is curated by a team of healthcare technology experts, practicing physicians, and AI specialists. Each issue is thoroughly researched and fact-checked to ensure you receive accurate, actionable information."
  },
  {
    question: "What topics does CLARA Insights cover?",
    answer: "We focus on Voice AI for healthcare, ambient clinical documentation, SOAP note automation, medical billing optimization, practice management, physician burnout reduction, and the business ROI of healthcare AI adoption."
  },
  {
    question: "Can I unsubscribe at any time?",
    answer: "Absolutely. Every email includes an unsubscribe link at the bottom. You can opt out with a single click, no questions asked. We respect your inbox and your time."
  },
  {
    question: "Do you share my email with third parties?",
    answer: "Never. We take your privacy seriously. Your email address is used solely to send you CLARA Insights and occasional service updates. We do not sell, rent, or share your information with third parties."
  },
  {
    question: "Can I access past issues?",
    answer: "Yes! All past issues are archived on our website. Subscribers have full access to our complete newsletter library, dating back to our first issue in 2023."
  },
  {
    question: "Is this newsletter only for doctors?",
    answer: "Not at all! While physicians make up our largest reader segment, CLARA Insights is valuable for practice administrators, healthcare executives, clinic managers, medical coders, and anyone interested in healthcare automation and AI."
  },
  {
    question: "How can I suggest a topic for future issues?",
    answer: "We love hearing from our community! Email us at hello@clara-insights.com with your topic suggestions, questions, or feedback. We read every message and use reader input to guide our content calendar."
  },
  {
    question: "Do you offer a paid version with extra features?",
    answer: "Currently, CLARA Insights is free for everyone. We're exploring premium offerings like exclusive webinars, practice implementation guides, and direct consultations. Subscribers will be the first to know when these become available."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#0B1121] border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 text-lg">
              Everything you need to know about CLARA Insights
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-brand-500/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="text-white font-semibold pr-8">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-brand-400 flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openIndex === index && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-6 pb-5 pt-0 text-slate-300 leading-relaxed animate-fadeIn"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA after FAQ */}
          <div className="mt-12 text-center">
            <p className="text-slate-400 mb-6">
              Still have questions? We're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@clara-insights.com"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Us
              </a>
              <a
                href="#subscribe"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-600 text-white font-medium hover:bg-brand-500 transition-all shadow-lg shadow-brand-500/25"
                data-analytics="faq-cta-click"
              >
                Subscribe Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
