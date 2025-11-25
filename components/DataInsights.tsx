import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { ChartDataPoint } from '../types';

const data: ChartDataPoint[] = [
  { month: 'Jan', efficiency: 20, burnout: 85 },
  { month: 'Feb', efficiency: 35, burnout: 78 },
  { month: 'Mar', efficiency: 50, burnout: 65 },
  { month: 'Apr', efficiency: 65, burnout: 55 },
  { month: 'May', efficiency: 82, burnout: 40 },
  { month: 'Jun', efficiency: 95, burnout: 25 },
];

const DataInsights: React.FC = () => {
  return (
    <section id="data" className="py-24 bg-[#0B1121] border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">The Data Doesn't Lie</h2>
            <p className="text-slate-400 mb-8 text-lg leading-relaxed">
              Implementation of CLARA across mid-sized clinics has shown an inverse correlation between Voice AI adoption and physician burnout rates.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-brand-500/20 flex items-center justify-center mt-1">
                  <svg className="h-5 w-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-white">95% Reduction in After-Hours Charting</p>
                  <p className="text-sm text-slate-500">Doctors go home on time, not after dinner.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-brand-500/20 flex items-center justify-center mt-1">
                  <svg className="h-5 w-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-white">2.5x Faster Coding Accuracy</p>
                  <p className="text-sm text-slate-500">Automated CPT matching reduces claim denials.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="lg:w-1/2 w-full h-96 bg-[#030712] rounded-3xl p-8 border border-white/10 shadow-2xl relative overflow-hidden group">
            {/* Ambient Background for Chart */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-[80px]"></div>
            
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
                  itemStyle={{ fontSize: '12px', color: '#fff' }}
                  labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
                />
                <Area type="monotone" dataKey="efficiency" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorEff)" name="Workflow Efficiency" />
                <Area type="monotone" dataKey="burnout" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" fill="none" name="Burnout Rate" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="text-center mt-4 text-xs text-slate-500 font-mono tracking-wider">Q1-Q2 2025 IMPACT ANALYSIS</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataInsights;