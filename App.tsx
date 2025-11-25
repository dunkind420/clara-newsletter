import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import DataInsights from './components/DataInsights';
import Testimonials from './components/Testimonials';
import PastIssues from './components/PastIssues';
import FAQ from './components/FAQ';
import SampleGenerator from './components/SampleGenerator';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#030712] text-white overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <Hero />

        <section id="features" className="py-24 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Providers Read CLARA</h2>
               <p className="text-slate-400">Actionable insights delivered to your inbox every Tuesday.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/50 hover:bg-white/[0.07] transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Voice-First Analysis</h3>
                <p className="text-slate-400 leading-relaxed">Deep dives into how CLARA processes ambient conversation into structured SOAP notes.</p>
              </div>

              {/* Card 2 */}
              <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/[0.07] transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-6 text-purple-400 group-hover:text-purple-300 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Billing & Compliance</h3>
                <p className="text-slate-400 leading-relaxed">Stay ahead of regulatory changes. We track how AI coding reduces claim denials automatically.</p>
              </div>

              {/* Card 3 */}
              <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/50 hover:bg-white/[0.07] transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-6 text-teal-400 group-hover:text-teal-300 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Business ROI</h3>
                <p className="text-slate-400 leading-relaxed">Real case studies on the financial impact of implementing Voice AI in private practices.</p>
              </div>
            </div>
          </div>
        </section>

        <DataInsights />

        <Testimonials />

        <PastIssues />

        <FAQ />

        <SampleGenerator />
      </main>
      <Footer />
    </div>
  );
}

export default App;