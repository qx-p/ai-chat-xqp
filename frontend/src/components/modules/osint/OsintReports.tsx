import React from 'react';
import { motion } from 'framer-motion';
import { FileText, User, Network, Search } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon';

export function OsintReports({ targetProfile, setTargetProfile, reportCreationTime, results, handleRefineSearch }: any) {
  return (
    <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-5xl mx-auto space-y-8 mt-10">
      <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-10 shadow-2xl backdrop-blur-2xl">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><FileText size={24} /></div>
            <div>
              <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Live Target Dossier</h2>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Generated: {reportCreationTime || 'Pending Initialization'}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 flex items-center gap-2"><User size={14}/> Known Parameters</h3>
              <div className="grid grid-cols-2 gap-6 bg-black/20 p-6 rounded-2xl border border-white/5">
                <ReportField label="First Name" value={targetProfile.firstName} onChange={(v:any) => setTargetProfile({...targetProfile, firstName: v})} />
                <ReportField label="Last Name" value={targetProfile.lastName} onChange={(v:any) => setTargetProfile({...targetProfile, lastName: v})} />
                <ReportField label="Alias / Steam" value={targetProfile.alias} onChange={(v:any) => setTargetProfile({...targetProfile, alias: v})} />
                <ReportField label="Phone" value={targetProfile.phone} onChange={(v:any) => setTargetProfile({...targetProfile, phone: v})} />
                <ReportField label="Email" value={targetProfile.email} onChange={(v:any) => setTargetProfile({...targetProfile, email: v})} />
                <ReportField label="Location" value={`${targetProfile.city} ${targetProfile.country}`.trim()} onChange={() => {}} />
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-[10px] font-black text-[#10B981] uppercase tracking-[0.3em] mb-6 flex items-center gap-2"><Network size={14}/> Correlated Nodes (Results)</h3>
              <div className="space-y-3">
                {results ? (
                  results.engines[0]?.data?.filter((d:any) => d.status === 'Profile Found').map((node:any, i:number) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center gap-4">
                        <PlatformIcon name={node.platform} size={24} />
                        <div><div className="text-xs font-black text-white uppercase">{node.label}</div><a href={node.url} target="_blank" className="text-[9px] text-primary hover:underline">{node.url}</a></div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-white/30 italic">No nodes correlated yet. Run OSINT deep scan.</div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex justify-end">
          <button onClick={handleRefineSearch} className="bg-[#10B981] hover:bg-[#059669] text-slate-950 px-8 py-4 rounded-xl font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center gap-3">
            <Search size={18} /> Update Info & Rescan
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ReportField({ label, value, onChange }: any) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[9px] text-white/30 uppercase font-black tracking-widest">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="Unknown" className="bg-transparent border-b border-white/10 px-1 py-1 text-sm font-bold text-white focus:outline-none focus:border-primary transition-colors" />
    </div>
  );
}
