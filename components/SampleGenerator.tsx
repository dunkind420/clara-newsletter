import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateSampleNewsletter } from '../services/geminiService';
import { LoadingState } from '../types';

const SampleGenerator: React.FC = () => {
  const [content, setContent] = useState<string | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerate = async () => {
    setLoadingState(LoadingState.LOADING);
    try {
      const text = await generateSampleNewsletter();
      setContent(text);
      setLoadingState(LoadingState.SUCCESS);
    } catch (e) {
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <section id="sample" className="py-24 bg-gradient-to-b from-[#030712] to-[#0B1121] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">See What You're Missing</h2>
          <p className="text-slate-400 mb-10 text-lg">
            Not convinced? Let our AI generate a snippet from this week's issue about CLARA's impact on clinical workflows. 
            Experience the quality of insights we deliver weekly.
          </p>
          
          {loadingState === LoadingState.IDLE && (
            <button
              onClick={handleGenerate}
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 font-semibold text-slate-900 shadow-2xl transition-all duration-300 hover:bg-slate-100 hover:scale-105 hover:shadow-brand-500/20"
            >
              <span className="mr-3 text-brand-600">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M16.0077 3.99988L17.2503 7.43485L20.515 8.83511L17.2503 10.2354L16.0077 13.6703L14.7651 10.2354L11.5004 8.83511L14.7651 7.43485L16.0077 3.99988ZM8.49812 6.99988L10.2378 11.8094L14.8086 13.7698L10.2378 15.7301L8.49812 20.5396L6.75844 15.7301L2.18762 13.7698L6.75844 11.8094L8.49812 6.99988Z"></path>
                </svg>
              </span>
              Generate Sample Issue
              <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-r from-transparent via-slate-200/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            </button>
          )}
        </div>

        {(loadingState === LoadingState.LOADING || loadingState === LoadingState.SUCCESS) && (
          <div className="max-w-2xl mx-auto bg-[#0F172A] rounded-2xl shadow-2xl overflow-hidden border border-white/10 min-h-[300px] transition-all duration-500 ring-1 ring-white/5">
            <div className="bg-[#1E293B]/50 border-b border-white/5 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="text-xs text-slate-500 font-mono">preview-issue-104.md</span>
            </div>
            <div className="p-8 md:p-10">
              {loadingState === LoadingState.LOADING ? (
                <div className="space-y-4 animate-pulse">
                  <div className="h-6 bg-slate-700/50 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-700/50 rounded w-full"></div>
                  <div className="h-4 bg-slate-700/50 rounded w-full"></div>
                  <div className="h-4 bg-slate-700/50 rounded w-5/6"></div>
                  <div className="space-y-2 mt-8">
                    <div className="h-3 bg-slate-700/30 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-700/30 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-700/30 rounded w-1/2"></div>
                  </div>
                </div>
              ) : (
                <div className="prose prose-invert prose-headings:font-sans prose-headings:font-bold prose-a:text-brand-400 max-w-none">
                  <ReactMarkdown>{content || ''}</ReactMarkdown>
                  <div className="mt-8 pt-6 border-t border-white/5 text-center">
                    <p className="text-xs text-slate-500 uppercase tracking-widest">Generated live by Gemini 2.5 Flash</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SampleGenerator;