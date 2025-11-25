import React from 'react';

interface Testimonial {
  name: string;
  role: string;
  practice: string;
  content: string;
  image?: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. Sarah Chen",
    role: "Family Medicine Physician",
    practice: "Pacific Health Group",
    content: "CLARA Insights has been transformative for our practice. The weekly updates on AI automation helped us reduce documentation time by 75%. Our team can finally focus on patient care instead of paperwork."
  },
  {
    name: "Dr. Michael Rodriguez",
    role: "Internal Medicine",
    practice: "Metro Clinic Network",
    content: "I was skeptical about AI in healthcare until I started reading CLARA Insights. The case studies and ROI breakdowns convinced me to implement Voice AI. We're now seeing 3 more patients per day with zero burnout increase."
  },
  {
    name: "Dr. Jennifer Williams",
    role: "Practice Administrator",
    practice: "Wellness Medical Partners",
    content: "Every Tuesday, I forward CLARA Insights to our entire leadership team. The insights on billing automation alone saved us $120K in denied claims last quarter. This newsletter is required reading for anyone running a modern practice."
  },
  {
    name: "Dr. James Patterson",
    role: "Cardiology Specialist",
    practice: "Heart & Vascular Institute",
    content: "CLARA Insights cuts through the noise. No fluff, just actionable data on how AI is reshaping clinical workflows. The deep dives into SOAP note automation helped us choose the right vendor and negotiate better terms."
  },
  {
    name: "Dr. Lisa Kumar",
    role: "Pediatrician",
    practice: "Children's Health Associates",
    content: "I've subscribed to dozens of healthcare newsletters. CLARA Insights is the only one I actually read every week. The Voice AI analysis is phenomenal, and the billing compliance updates have kept us ahead of regulatory changes."
  },
  {
    name: "Dr. Robert Thompson",
    role: "Chief Medical Officer",
    practice: "Regional Care Systems",
    content: "As CMO overseeing 12 clinics, CLARA Insights gives me the competitive intelligence I need. The business ROI section helped us build a $2M business case for practice-wide AI adoption. Absolutely essential reading."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-[#0B1121] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Healthcare Leaders Nationwide
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Join 15,000+ providers who rely on CLARA Insights to stay ahead of industry trends and maximize practice efficiency.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.07] hover:border-brand-500/50 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="text-brand-500/30 mb-4">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.956.76-3.022.66-1.065 1.515-1.867 2.558-2.403L9.373 5c-.8.396-1.56.898-2.26 1.505-.71.607-1.34 1.305-1.9 2.094s-.98 1.68-1.25 2.69-.346 2.04-.217 3.1c.168 1.4.62 2.52 1.356 3.35.735.84 1.652 1.26 2.748 1.26.965 0 1.766-.29 2.4-.878.628-.576.94-1.365.94-2.368l.002.003zm9.124 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.692-1.327-.817-.56-.124-1.074-.13-1.54-.022-.16-.94.09-1.95.75-3.02.66-1.06 1.514-1.86 2.557-2.4L18.49 5c-.8.396-1.555.898-2.26 1.505-.708.607-1.34 1.305-1.894 2.094-.556.79-.97 1.68-1.24 2.69-.273 1-.345 2.04-.217 3.1.165 1.4.615 2.52 1.35 3.35.732.833 1.646 1.25 2.742 1.25.967 0 1.768-.29 2.402-.876.627-.576.942-1.365.942-2.368v.01z" />
                </svg>
              </div>

              {/* Content */}
              <p className="text-slate-300 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center gap-4">
                  {/* Avatar placeholder */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                    <p className="text-xs text-slate-500">{testimonial.practice}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">15,000+</div>
            <div className="text-sm text-slate-400 uppercase tracking-wider">Active Subscribers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
            <div className="text-sm text-slate-400 uppercase tracking-wider">Open Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">104</div>
            <div className="text-sm text-slate-400 uppercase tracking-wider">Issues Published</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-sm text-slate-400 uppercase tracking-wider">Reader Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
