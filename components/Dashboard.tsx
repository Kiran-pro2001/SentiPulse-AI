
import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, RadialBarChart, RadialBar
} from 'recharts';
import { SentimentReport, SentimentType } from '../types';

interface DashboardProps {
  report: SentimentReport;
  fileName: string;
  onReset: () => void;
  onDownloadPdf: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ report, fileName, onReset, onDownloadPdf }) => {
  const getSentimentColor = (type: SentimentType | string) => {
    const t = type.toLowerCase();
    if (t.includes('pos')) return '#10b981'; // Emerald
    if (t.includes('neg')) return '#ef4444'; // Red
    if (t.includes('mix')) return '#f59e0b'; // Amber
    return '#64748b'; // Slate
  };

  const radialData = report.categories.map((c, i) => ({
    name: c.name,
    uv: Math.abs(c.score * 100),
    fill: ['#2563eb', '#8b5cf6', '#10b981', '#f59e0b'][i % 4]
  }));

  const maxVal = Math.max(...report.wordCloud.map(w => w.value));
  const minVal = Math.min(...report.wordCloud.map(w => w.value));
  
  const getFontSize = (val: number) => {
    const minSize = 0.85; // rem
    const maxSize = 2.5; // rem
    if (maxVal === minVal) return 1.5 + 'rem';
    const size = minSize + ((val - minVal) / (maxVal - minVal)) * (maxSize - minSize);
    return `${size}rem`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Web Only Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 no-print">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Intelligence Command</h1>
          <p className="text-slate-500 font-medium italic">Data Source: <span className="text-blue-600 font-bold">{fileName}</span></p>
        </div>
        <div className="flex gap-3">
          <button onClick={onReset} className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm flex items-center gap-2 transition-all active:scale-95">
            <i className="fas fa-arrow-left"></i> New Session
          </button>
          <button onClick={onDownloadPdf} className="px-8 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-black shadow-2xl flex items-center gap-2 transition-transform active:scale-95">
            <i className="fas fa-file-pdf text-red-400"></i> Generate Executive PDF
          </button>
        </div>
      </div>

      {/* MASTER REPORT CONTAINER - Width fixed at 800px for PDF capture to avoid "half-cut" issues */}
      <div 
        id="report-content" 
        className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden print:shadow-none print:border-0 mx-auto" 
        style={{ width: '800px', minHeight: '1131px' }}
      >
        
        {/* HEADER */}
        <div className="p-10 border-b-[12px] border-slate-900 flex justify-between items-start bg-slate-50/50">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl">
                <i className="fas fa-brain text-blue-400 text-2xl"></i>
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">SentiPulse AI</h2>
                <span className="text-[9px] font-black text-blue-600 tracking-[0.5em] uppercase">Intelligence Division</span>
              </div>
            </div>
            <div>
              <h3 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-4 uppercase">Sentiment Audit</h3>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[9px] font-black rounded-full uppercase tracking-widest">Verified Strategic Report</span>
              </div>
            </div>
          </div>
          <div className="text-right">
             <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Session ID</p>
                <p className="text-xs font-mono font-bold text-slate-900 mb-4 tracking-tighter">#{Math.random().toString(36).substring(7).toUpperCase()}</p>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Issued Date</p>
                <p className="text-xs font-bold text-slate-900">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
             </div>
          </div>
        </div>

        {/* ANALYTICS MODULES */}
        <div className="p-10 space-y-16">
          
          {/* PHASE 01: GLOBAL INDICATORS */}
          <section className="break-inside-avoid">
            <div className="flex flex-col gap-1 mb-8">
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">01</span>
                <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest">Global Sentiment Pulse</h4>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-900 rounded-[2rem] p-8 text-white flex flex-col justify-between shadow-xl min-h-[300px]">
                <div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Aggregate Classification</p>
                  <h5 className="text-5xl font-black tracking-tighter" style={{ color: getSentimentColor(report.overallSentiment) }}>
                    {report.overallSentiment}
                  </h5>
                </div>
                <div className="mt-8">
                   <div className="flex justify-between items-end mb-2">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Confidence Index</span>
                     <span className="text-2xl font-black text-blue-400">{Math.round(((report.sentimentScore + 1) / 2) * 100)}%</span>
                   </div>
                   <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${((report.sentimentScore + 1) / 2) * 100}%` }}></div>
                   </div>
                   <div className="mt-2 flex justify-between items-center text-[7px] text-slate-500 font-bold uppercase tracking-wider">
                      <span>Negative Valence</span>
                      <span>Positive Valence</span>
                   </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center justify-center text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Subjectivity</p>
                    <span className="text-3xl font-black text-slate-900">{(report.averageSubjectivity * 100).toFixed(0)}%</span>
                    <p className="text-[8px] font-bold text-slate-400 mt-2 uppercase">
                      {report.averageSubjectivity > 0.5 ? "Opinion Heavy" : "Fact Heavy"}
                    </p>
                 </div>
                 <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col items-center justify-center text-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Polarity</p>
                    <span className="text-3xl font-black text-slate-900">{report.averagePolarity.toFixed(2)}</span>
                    <p className="text-[8px] font-bold text-slate-400 mt-2 uppercase">
                      {report.averagePolarity > 0 ? "Growth Mindset" : "Risk Detected"}
                    </p>
                 </div>
                 <div className="col-span-2 bg-blue-50/50 p-6 rounded-3xl border border-blue-100 text-center flex flex-col justify-center">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Metric Definition</p>
                    <p className="text-[8px] font-bold text-slate-500 uppercase leading-none">Subj: 0(Fact)-1(Op) | Pol: -1(Neg)-1(Pos)</p>
                 </div>
              </div>
            </div>
          </section>

          {/* PHASE 02: EXECUTIVE SUMMARY */}
          <section className="break-inside-avoid bg-slate-50/50 rounded-[2rem] p-10 border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">02</span>
              <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest">Executive Synthesis</h4>
            </div>
            <div className="max-w-2xl mx-auto">
              <p className="text-xl font-bold text-slate-800 leading-[1.6] italic mb-10 relative text-center">
                <i className="fas fa-quote-left text-slate-200 absolute -left-10 -top-4 text-5xl"></i>
                {report.customerSummary}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {report.keyPoints.slice(0, 6).map((point, i) => (
                  <div key={i} className="flex gap-4 items-start bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <i className="fas fa-check text-[10px]"></i>
                    </div>
                    <p className="text-[11px] font-bold text-slate-600 leading-tight">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PHASE 03: VISUAL INTELLIGENCE */}
          <section className="break-inside-avoid">
            <div className="flex items-center gap-4 mb-10">
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">03</span>
              <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest">Intelligence Matrices</h4>
            </div>
            
            <div className="grid grid-cols-1 gap-10">
               <div className="flex gap-10 items-center bg-white border border-slate-100 p-8 rounded-[2rem] shadow-sm">
                  <div className="w-[300px] h-[300px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 text-center">Category Distribution</p>
                    <ResponsiveContainer width="100%" height="100%">
                      <RadialBarChart cx="50%" cy="50%" innerRadius="25%" outerRadius="95%" barSize={18} data={radialData}>
                        <RadialBar isAnimationActive={false} label={{ position: 'insideStart', fill: '#fff', fontSize: 9, fontWeight: 'bold' }} background dataKey="uv" />
                      </RadialBarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-grow space-y-3">
                     {report.categories.map((cat, i) => (
                       <div key={i} className="flex justify-between items-center px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: radialData[i].fill }}></div>
                            <span className="text-[11px] font-black text-slate-700 uppercase">{cat.name}</span>
                          </div>
                          <span className="text-[10px] font-black bg-white px-2 py-0.5 rounded-full text-slate-900 border border-slate-100">{cat.sentiment}</span>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="bg-white border border-slate-100 p-10 rounded-[2rem] shadow-sm">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-10 text-center">Temporal Sentiment Evolution (10-Day Trend)</p>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={report.timelineData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={9} axisLine={false} tickLine={false} />
                        <YAxis stroke="#94a3b8" fontSize={9} axisLine={false} tickLine={false} />
                        <Area isAnimationActive={false} type="monotone" dataKey="score" fill="#dbeafe" stroke="#2563eb" strokeWidth={3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
               </div>
            </div>
          </section>

          {/* PHASE 04: KEYWORD CLOUD */}
          <section className="break-inside-avoid">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">04</span>
              <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest">Semantic Weighting</h4>
            </div>
            <div className="bg-slate-900 rounded-[2.5rem] p-12 text-center shadow-2xl relative overflow-hidden">
               <div className="absolute inset-0 bg-blue-500/5 pointer-events-none"></div>
               <div className="relative z-10 flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
                  {report.wordCloud.map((word, i) => (
                    <div 
                      key={i} 
                      className="cursor-default"
                      style={{ 
                        fontSize: getFontSize(word.value),
                        opacity: 0.6 + (word.value / maxVal) * 0.4
                      }}
                    >
                      <span className="text-blue-500 font-black mr-1 opacity-50">#</span>
                      <span className="text-white font-bold tracking-tighter uppercase whitespace-nowrap">
                        {word.text}
                      </span>
                    </div>
                  ))}
               </div>
            </div>
          </section>

          {/* PHASE 05: ACTION ROADMAP */}
          <section className="break-inside-avoid pt-12 border-t-4 border-slate-50">
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-xs">05</span>
              <h4 className="text-lg font-black text-slate-900 uppercase tracking-widest">Growth Roadmap</h4>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {report.actionItems.map((item, i) => (
                <div key={i} className="flex items-center gap-8 p-6 bg-white border border-slate-200 rounded-3xl">
                  <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-xl font-black text-white shadow-lg shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest block mb-1">Strategic Item</span>
                    <p className="text-[13px] font-bold text-slate-800 leading-tight">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 2025 FOOTER Branding */}
        <div className="p-10 border-t border-slate-100 flex justify-between items-center bg-slate-50/50">
           <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">2025 SentiPulse AI Intelligence Engine</span>
           <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">End of Report</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
