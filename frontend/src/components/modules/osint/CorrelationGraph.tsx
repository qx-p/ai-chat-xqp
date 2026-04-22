import React from 'react';
import { motion } from 'framer-motion';
import { Target, XCircle } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon';

export function CorrelationGraph({ results, setShowCorrelation }: any) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl p-12 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-12 left-12 z-50">
        <h3 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">Identity <span className="text-primary">Analyzer</span></h3>
        <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Visualizing logical data nodes</p>
      </div>
      <button onClick={() => setShowCorrelation(false)} className="absolute top-12 right-12 text-white/40 hover:text-white z-50 transition-all hover:rotate-90"><XCircle size={40} /></button>
      <div className="relative w-full h-full flex items-center justify-center mt-10">
        <div className="z-20 bg-slate-900 border-4 border-primary p-12 rounded-full shadow-[0_0_150px_rgba(56,189,248,0.3)] relative">
          <div className="absolute -inset-4 border border-primary/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <Target className="text-primary relative z-10" size={56} />
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs font-black text-white whitespace-nowrap bg-black/80 px-4 py-2 rounded-xl border border-white/10 uppercase tracking-widest">
            {results.query}
          </div>
        </div>
        {results.type === 'social' && results.engines[0]?.data?.filter((d:any) => d.status === 'Profile Found').map((node: any, i: number, arr: any[]) => {
          const angle = (i / arr.length) * 360;
          const radius = node.platform === 'steam' ? 200 : 300 + (i % 2 === 0 ? 50 : -50); 
          return (
            <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1, rotate: angle }} transition={{ duration: 1, delay: i * 0.1 }} className="absolute w-[800px] pointer-events-none">
              <div className="ml-auto pointer-events-auto" style={{ width: `${400 - radius}px` }}>
                <div className={`bg-slate-900/80 backdrop-blur-md border p-4 rounded-2xl flex items-center gap-4 w-fit shadow-2xl hover:scale-110 transition-all cursor-pointer ${node.platform === 'steam' ? 'border-[#00adee] shadow-[0_0_30px_rgba(0,173,238,0.3)] scale-110' : 'border-white/10 hover:border-primary'}`}>
                  <PlatformIcon name={node.platform} size={node.platform === 'steam' ? 32 : 28} />
                  <div className="flex flex-col">
                    <span className={`text-[11px] font-black uppercase tracking-wider ${node.platform === 'steam' ? 'text-[#00adee]' : 'text-white'}`}>{node.label}</span>
                    <span className="text-[9px] text-secondary font-bold uppercase">MATCH 100%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
