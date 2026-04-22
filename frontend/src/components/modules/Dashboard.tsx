'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  Shield, 
  Globe, 
  Zap, 
  Search, 
  AlertTriangle,
  Cpu,
  Lock,
  Database,
  Terminal,
  ChevronRight
} from 'lucide-react';

export default function Dashboard({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">
            Intelligence <span className="text-primary">Dashboard</span>
          </h1>
          <p className="text-white/40 text-sm font-medium">QXPOSIT Cyber Intelligence & Privacy Control Center // System Active</p>
        </div>
        <div className="flex gap-4">
          <StatusBadge icon={Shield} label="VPN" active />
          <StatusBadge icon={Globe} label="TOR" active={false} />
          <StatusBadge icon={Zap} label="NODES" value="12/12" />
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Column: System Overview */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          
          {/* Hero Stats */}
          <div className="grid grid-cols-3 gap-6">
            <StatCard 
              icon={Search} 
              label="Total Scans" 
              value="1,284" 
              trend="+12% today" 
              color="text-primary"
            />
            <StatCard 
              icon={AlertTriangle} 
              label="Threats Blocked" 
              value="42" 
              trend="Low Risk" 
              color="text-accent"
            />
            <StatCard 
              icon={Database} 
              label="Leaks Found" 
              value="3" 
              trend="Priority" 
              color="text-secondary"
            />
          </div>

          {/* Quick Access Grid */}
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/20 mb-6">Tactical Modules</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ModuleCard icon={Globe} label="Geo Map" desc="Live Tracking" onClick={() => setActiveTab('geo')} />
              <ModuleCard icon={Search} label="OSINT" desc="Data Aggregator" onClick={() => setActiveTab('osint')} />
              <ModuleCard icon={Shield} label="Privacy" desc="Safe Browser" onClick={() => setActiveTab('privacy')} />
              <ModuleCard icon={Activity} label="IP Intel" desc="Node Analysis" onClick={() => setActiveTab('ip')} />
            </div>
          </div>

          {/* Live Intelligence Feed */}
          <div className="bg-slate-950/60 border border-white/5 rounded-3xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/20">Live Intelligence Feed</h3>
              <span className="text-[10px] text-primary font-mono animate-pulse">● STREAMING_DATA</span>
            </div>
            <div className="space-y-4">
              <FeedItem time="19:07:22" type="GEO" msg="Unidentified aerial node detected in Central Europe sector." />
              <FeedItem time="18:44:01" type="PRIV" msg="Encrypted tunnel established via Node 04 (Amsterdam)." />
              <FeedItem time="18:32:15" type="SCAN" msg="Deep search for '8.8.8.8' completed. Classification: Public DNS." />
              <FeedItem time="17:59:44" type="SYS" msg="System core updated to v1.0.4. All modules operational." />
            </div>
          </div>
        </div>

        {/* Right Column: Security & Metrics */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          {/* Risk Score */}
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-950 border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center">
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="440" strokeDashoffset="80" className="text-primary" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-white">82</span>
                <span className="text-[10px] font-bold text-white/20 uppercase">Safety Score</span>
              </div>
            </div>
            <h4 className="font-bold text-white mb-2">Environment: Secure</h4>
            <p className="text-white/40 text-xs px-4">Your current connection is encrypted and your IP is obfuscated.</p>
          </div>

          {/* System Resources */}
          <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-md">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/20 mb-6">Hardware Status</h3>
            <div className="space-y-6">
              <ResourceBar label="CPU Load" value={24} />
              <ResourceBar label="Memory" value={42} />
              <ResourceBar label="Network" value={18} />
            </div>
          </div>

          {/* Quick Terminal */}
          <div className="bg-black border border-white/10 rounded-3xl p-6 font-mono text-[11px]">
            <div className="flex items-center gap-2 mb-4">
              <Terminal size={14} className="text-primary" />
              <span className="text-white/40">qxposit_terminal</span>
            </div>
            <div className="text-primary">
              <p>{">"} initializing_geo_engine... OK</p>
              <p>{">"} checking_osint_api... OK</p>
              <p>{">"} starting_flight_tracker... OK</p>
              <p className="animate-pulse">{">"} listening_for_targets_</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Sub-components ---

function StatusBadge({ icon: Icon, label, active, value }: any) {
  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${active || value ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-white/5 border-white/5 text-white/20'}`}>
      <Icon size={14} />
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      {value && <span className="ml-1 text-[10px] font-mono">{value}</span>}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, trend, color }: any) {
  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 hover:border-primary/20 transition-all group">
      <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors`}>
        <Icon size={20} className={color} />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] text-white/20 font-black uppercase tracking-widest mb-1">{label}</span>
        <span className="text-2xl font-black text-white">{value}</span>
        <span className={`text-[10px] font-bold mt-1 opacity-40`}>{trend}</span>
      </div>
    </div>
  );
}

function ModuleCard({ icon: Icon, label, desc, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className="bg-white/5 hover:bg-primary/10 border border-white/5 hover:border-primary/30 p-4 rounded-2xl cursor-pointer transition-all group text-center"
    >
      <Icon size={24} className="mx-auto mb-3 text-white/40 group-hover:text-primary transition-colors" />
      <div className="text-xs font-black text-white mb-1">{label}</div>
      <div className="text-[9px] text-white/20 uppercase font-bold tracking-tight">{desc}</div>
    </div>
  );
}

function ToolCard({ icon: Icon, label, desc, color }: any) {
  return (
    <div className="bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl transition-all group text-center cursor-pointer">
      <div className={`w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center mx-auto mb-3`}>
        <Icon size={18} className={color} />
      </div>
      <div className="text-[10px] font-black text-white mb-1">{label}</div>
      <div className="text-[8px] text-white/20 uppercase font-bold">{desc}</div>
    </div>
  );
}

function FeedItem({ time, type, msg }: any) {
  return (
    <div className="flex gap-4 p-3 hover:bg-white/5 rounded-xl transition-all cursor-default">
      <span className="text-[10px] font-mono text-white/20">{time}</span>
      <span className="text-[10px] font-black text-primary uppercase min-w-[40px]">{type}</span>
      <p className="text-[11px] text-white/60 leading-tight">{msg}</p>
    </div>
  );
}

function ResourceBar({ label, value }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className="h-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]"
        />
      </div>
    </div>
  );
}
