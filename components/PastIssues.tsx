import React from 'react';

interface Issue {
  number: number;
  title: string;
  date: string;
  description: string;
  topics: string[];
  readTime: string;
}

const pastIssues: Issue[] = [
  {
    number: 104,
    title: "The CLARA Effect: How Voice AI Reduced Burnout by 73%",
    date: "Nov 19, 2025",
    description: "Deep dive into a 6-month study across 47 practices showing dramatic reductions in physician burnout through ambient documentation.",
    topics: ["Voice AI", "Burnout Prevention", "Case Study"],
    readTime: "8 min"
  },
  {
    number: 103,
    title: "Billing Automation: The $120K Mistake Most Practices Make",
    date: "Nov 12, 2025",
    description: "Why manual CPT coding is leaving money on the table. Real examples of claim denial reduction through AI-powered billing.",
    topics: ["Billing", "Revenue", "Compliance"],
    readTime: "7 min"
  },
  {
    number: 102,
    title: "Front Desk Revolution: Automating Patient Intake in 2025",
    date: "Nov 5, 2025",
    description: "How leading practices are using AI to handle scheduling, insurance verification, and pre-visit paperwork autonomously.",
    topics: ["Automation", "Patient Experience", "ROI"],
    readTime: "9 min"
  }
];

const PastIssues: React.FC = () => {
  return (
    <section className="py-24 bg-[#030712] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Recent Issues
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Explore our latest insights on healthcare automation, Voice AI, and practice growth strategies.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {pastIssues.map((issue) => (
            <div
              key={issue.number}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.07] hover:border-brand-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-500/10 text-brand-400 text-sm font-bold">
                      #{issue.number}
                    </span>
                    <span className="text-sm text-slate-500">{issue.date}</span>
                    <span className="text-sm text-slate-500">•</span>
                    <span className="text-sm text-slate-500">{issue.readTime} read</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                    {issue.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-4">
                    {issue.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {issue.topics.map((topic, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-500/10 text-brand-300 border border-brand-500/20"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-all group-hover:bg-brand-500/20 group-hover:text-brand-300">
                    Read Issue
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#subscribe"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-brand-600 to-purple-600 text-white font-semibold shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-105 transition-all duration-300"
            data-analytics="past-issues-cta-click"
          >
            Subscribe for Weekly Insights
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PastIssues;
