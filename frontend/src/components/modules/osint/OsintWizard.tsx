import React from 'react';
import { motion } from 'framer-motion';
import { Database, Shield, Loader2, ChevronRight, CheckCircle2, Network, Upload, MapPin, User, Activity, Mail, Globe } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon';

export const WIZARD_QUESTIONS = [
  { id: 'country', label: "Target Country", placeholder: "e.g. Poland", icon: MapPin, desc: "Instantly drops irrelevant global regions." },
  { id: 'region', label: "State / Region", placeholder: "e.g. Mazowieckie", icon: MapPin, desc: "Narrows down local IP subnets." },
  { id: 'city', label: "City", placeholder: "e.g. Warsaw", icon: MapPin, desc: "Focuses social footprinting locally." },
  { id: 'firstName', label: "First Name", placeholder: "e.g. John", icon: User, desc: "Core identity seed." },
  { id: 'lastName', label: "Last Name", placeholder: "e.g. Doe", icon: User, desc: "Used for name permutations (e.g. j.doe)." },
  { id: 'alias', label: "Known Alias / Username", placeholder: "e.g. johndoe_official", icon: User, desc: "CRITICAL: Used to find profiles on Steam and other networks." },
  { id: 'phone', label: "Phone Number", placeholder: "e.g. +48 123 456 789", icon: Activity, desc: "Highly correlated identity marker.", type: 'tel' },
  { id: 'email', label: "Email Address", placeholder: "e.g. target@example.com", icon: Mail, desc: "Cross-referenced against known breaches.", type: 'email' },
  { id: 'ip', label: "Known IP Address", placeholder: "e.g. 192.168.1.1", icon: Globe, desc: "Pinpoints physical location." },
  { id: 'imageApp', label: "Upload Evidence / App Name", placeholder: "e.g. Steam Screenshot, Tinder", icon: Upload, desc: "Drop a screenshot or type the app name observed." },
];

export function OsintWizard({ 
  wizardStep, setWizardStep, 
  targetProfile, setTargetProfile, 
  isTransitioning, handleNextStep, 
  results, showCorrelation 
}: any) {
  const currentQ = WIZARD_QUESTIONS[wizardStep - 1];

  return (
    <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto h-full flex flex-col justify-center">
      {wizardStep === 0 && (
        <div className="flex flex-col items-center justify-center text-center space-y-10 min-h-[60vh]">
          <div className="w-32 h-32 rounded-full bg-primary/5 border border-primary/10 flex items-center justify-center shadow-[0_0_80px_rgba(56,189,248,0.1)] relative">
            <Database size={48} className="text-primary" />
            <div className="absolute -right-4 -bottom-4 w-12 h-12 bg-slate-900 border border-primary/30 rounded-full flex items-center justify-center shadow-xl">
              <PlatformIcon name="steam" size={24} />
            </div>
          </div>
          <div>
            <h1 className="text-5xl font-black text-white tracking-tighter mb-4 uppercase">QXPOSIT <span className="text-primary">OSINT</span></h1>
            <p className="text-white/30 text-xs font-black uppercase tracking-[0.4em] max-w-lg leading-loose mx-auto">
              Sequential Correlation Engine // High Priority: Steam Intelligence
            </p>
          </div>
          <button onClick={() => setWizardStep(1)} className="bg-[#10B981] hover:bg-[#059669] text-slate-950 text-xl font-black uppercase tracking-[0.2em] px-16 py-6 rounded-3xl shadow-[0_0_50px_rgba(16,185,129,0.4)] hover:scale-105 transition-all flex items-center gap-4">
            <Shield size={28} /> Start OSINT
          </button>
        </div>
      )}

      {isTransitioning && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center">
          <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden mb-6">
             <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 0.8 }} className="h-full bg-primary" />
          </div>
          <div className="text-primary font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Processing input parameters...</div>
        </motion.div>
      )}

      {wizardStep > 0 && wizardStep <= WIZARD_QUESTIONS.length && !isTransitioning && (
        <div className="min-h-[60vh] flex flex-col items-center justify-center pt-10">
          <div className="w-full max-w-2xl bg-slate-900/80 border border-white/10 rounded-[32px] p-12 shadow-2xl backdrop-blur-xl relative">
            <div className="absolute top-8 right-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Step {wizardStep} / {WIZARD_QUESTIONS.length}</div>
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                {currentQ && <currentQ.icon size={32} />}
              </div>
              <div>
                <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">{currentQ?.label}</h2>
                <p className="text-white/40 text-xs tracking-widest uppercase">{currentQ?.desc}</p>
              </div>
              <div className="w-full pt-6">
                <input 
                  type={currentQ?.type || "text"} value={targetProfile[currentQ?.id as keyof typeof targetProfile]} onChange={(e) => setTargetProfile({...targetProfile, [currentQ!.id]: e.target.value})}
                  placeholder={currentQ?.placeholder}
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-6 px-8 text-center text-xl font-bold text-white focus:outline-none focus:border-primary/50 focus:bg-black/60 transition-all placeholder:text-white/10 placeholder:font-normal"
                  autoFocus onKeyDown={(e) => { if (e.key === 'Enter') handleNextStep(); }}
                />
              </div>
              <div className="w-full flex gap-4 pt-8">
                <button onClick={handleNextStep} className="flex-1 bg-white/5 text-white/40 font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:bg-white/10 transition-all">Skip</button>
                <button onClick={handleNextStep} className="flex-1 bg-primary text-slate-950 font-black uppercase tracking-[0.2em] py-5 rounded-2xl hover:shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-all flex justify-center items-center gap-2">Next <ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
      )}

      {wizardStep === WIZARD_QUESTIONS.length + 1 && (
        <div className="absolute inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex flex-col items-center justify-center">
          <div className="relative"><Network className="text-primary/20 absolute -inset-10 w-32 h-32 animate-spin-slow" /><Loader2 className="text-primary animate-spin relative z-10" size={48} /></div>
          <div className="mt-12 text-primary font-black uppercase tracking-[0.4em] text-sm animate-pulse text-center space-y-3">
            <div>EXECUTING_DEEP_CORRELATION...</div><div className="text-[10px] text-white/40">Targeting Steam & Global Networks</div>
          </div>
        </div>
      )}

      {wizardStep === WIZARD_QUESTIONS.length + 2 && results && !showCorrelation && (
        <div className="space-y-6 animate-in fade-in zoom-in duration-500 max-w-6xl w-full">
          <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-8 flex flex-wrap gap-8 items-center justify-between shadow-2xl backdrop-blur-2xl relative overflow-hidden">
            <div className="flex items-center gap-8 z-10">
              <div className="w-20 h-20 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center text-[#10B981]"><CheckCircle2 size={32} /></div>
              <div>
                <div className="flex items-center gap-3 mb-1"><span className="text-[10px] font-black text-[#10B981] uppercase tracking-[0.3em] bg-[#10B981]/10 px-2 py-0.5 rounded">TARGET_ACQUIRED</span></div>
                <h2 className="text-4xl font-black text-white tracking-tighter">{results.query}</h2>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
