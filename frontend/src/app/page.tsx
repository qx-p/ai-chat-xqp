'use client';

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Search, 
  Globe, 
  Map as MapIcon, 
  Activity, 
  Settings, 
  User, 
  Bell,
  Home as HomeIcon,
  Cpu,
  Database,
  Lock,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Users,
  Mail,
  ShieldCheck,
  FileText,
  BookOpen,
  FlaskConical,
  Wifi,
  LayoutDashboard,
  Power
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

const GeoMap = dynamic(() => import('@/components/modules/GeoMap'), { 
  ssr: false,
  loading: () => <div className="h-full w-full flex items-center justify-center text-primary/40 font-mono">INITIALIZING_MAP_ENGINE...</div>
});

const Dashboard = dynamic(() => import('@/components/modules/Dashboard'), { ssr: false });
const Home = dynamic(() => import('@/components/modules/Home'), { ssr: false });
const OSINT = dynamic(() => import('@/components/modules/OSINT'), { ssr: false });

type ModuleId = 'home' | 'geo' | 'osint' | 'ip' | 'domain' | 'social' | 'email' | 'privacy' | 'reports' | 'risk' | 'ai' | 'wiki' | 'tools' | 'dashboard' | 'settings';

export default function CyberControlCenter() {
  const [activeTab, setActiveTab] = useState<ModuleId>('home'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [securityStatus, setSecurityStatus] = useState<any>(null);
  const [showWarning, setShowWarning] = useState<string | null>(null);

  useEffect(() => {
    const checkSecurity = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/privacy/check-tools');
        const data = await res.json();
        setSecurityStatus(data);
      } catch (e) {
        console.error("Security check failed", e);
      }
    };
    checkSecurity();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(searchQuery);
  };

  const menuItems = [
    { id: 'home', icon: HomeIcon, label: 'STRONA GŁÓWNA' },
    { id: 'dashboard', icon: LayoutDashboard, label: 'DASHBOARD' },
    { id: 'geo', icon: MapIcon, label: 'Geo Map (World View)' },
    { id: 'osint', icon: Search, label: 'OSINT Search Center' },
    { id: 'ip', icon: CrosshairIcon, label: 'IP Intelligence' },
    { id: 'domain', icon: Globe, label: 'Domain Analyzer' },
    { id: 'social', icon: Users, label: 'Social Tracker' },
    { id: 'email', icon: Mail, label: 'Email Intel' },
    { id: 'privacy', icon: ShieldCheck, label: 'Privacy Control' },
    { id: 'reports', icon: FileText, label: 'Report Center' },
    { id: 'risk', icon: AlertTriangle, label: 'Risk Analyzer' },
    { id: 'ai', icon: Cpu, label: 'AI Analysis Hub' },
    { id: 'wiki', icon: BookOpen, label: 'OSINT Wiki' },
    { id: 'tools', icon: FlaskConical, label: 'Tools Hub' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-950/80 backdrop-blur-2xl flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(56,189,248,0.2)]">
            <Shield className="text-primary w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black glow-text-blue tracking-tighter leading-none">QXPOSIT</span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-primary/60 font-bold mt-1">Intelligence Center</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1 custom-scrollbar">
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.id}
              icon={item.icon} 
              label={item.label} 
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id as ModuleId)}
            />
          ))}
          <div className="pt-6 pb-2 px-4 text-[10px] uppercase tracking-widest text-foreground/20 font-black">System</div>
          <SidebarItem icon={Settings} label="Global Settings" active={activeTab === 'settings'} onClick={() => {}} />
        </nav>

        <div className="p-4 bg-black/20">
          <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center overflow-hidden">
              <User size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold tracking-tight">Admin Terminal</span>
              <span className="text-[9px] text-secondary font-black uppercase flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse" /> Clear Lvl 5
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Bar */}
        <header className="h-20 flex items-center justify-between px-8 bg-slate-950/40 backdrop-blur-md z-10">
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-2xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Global Search: IP, Domain, Email, Alias..."
              className="w-full bg-slate-900/40 border border-white/5 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary/30 focus:ring-1 focus:ring-primary/20 transition-all text-sm placeholder:text-white/10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="flex items-center gap-6">
            {/* Privacy Status Indicators */}
            <div className="flex items-center gap-4 bg-black/30 px-4 py-2 rounded-2xl border border-white/5">
              <StatusIndicator 
                icon={ShieldCheck} 
                label="VPN" 
                active={securityStatus?.protonvpn?.installed} 
              />
              <div className="w-[1px] h-4 bg-white/10" />
              <StatusIndicator 
                icon={Globe} 
                label="TOR" 
                active={securityStatus?.tor?.installed} 
              />
              <div className="w-[1px] h-4 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[8px] uppercase text-foreground/30 font-bold tracking-tighter">OPSEC STATUS</span>
                <span className={`text-[9px] font-black uppercase tracking-widest ${Object.values(securityStatus || {}).every((t: any) => t.installed) ? 'text-secondary' : 'text-red-500'}`}>
                  {Object.values(securityStatus || {}).every((t: any) => t.installed) ? 'SECURE' : 'COMPROMISED'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2.5 rounded-xl bg-slate-900/50 border border-white/5 hover:border-primary/30 transition-all relative">
                <Bell size={20} className="text-foreground/60" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-accent rounded-full border-2 border-slate-900" />
              </button>
              <button className="p-2.5 rounded-xl bg-primary text-slate-950 hover:opacity-90 transition-all">
                <Power size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* Content Viewport */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full overflow-hidden custom-scrollbar"
            >
              {renderModule(activeTab, submittedQuery, setActiveTab, securityStatus, setShowWarning)}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Security Warning Modal */}
      <AnimatePresence>
        {showWarning && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="bg-slate-900 border border-primary/20 rounded-[32px] p-10 max-w-sm w-full shadow-2xl text-center"
            >
              <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
                <Shield size={36} className="text-primary" />
              </div>

              <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Tool Not Found</h2>
              <p className="text-white/40 text-sm mb-8 leading-relaxed">
                Please install <span className="text-primary font-bold">{securityStatus?.[showWarning]?.name || showWarning}</span> to maintain secure operations.
              </p>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => window.open(
                    showWarning === 'firefox' ? 'https://www.mozilla.org/firefox/' : 
                    showWarning === 'tor' ? 'https://www.torproject.org/' : 
                    'https://protonvpn.com/', '_blank'
                  )}
                  className="w-full py-4 bg-primary text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:opacity-90 transition-all"
                >
                  Download Tool
                </button>
                <button 
                  onClick={() => setShowWarning(null)}
                  className="w-full py-4 bg-white/5 text-white/40 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Helper Components ---

function CrosshairIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" /><line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" />
    </svg>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl cursor-pointer transition-all relative group ${
        active 
          ? 'bg-primary/10 text-primary shadow-[0_0_20px_rgba(56,189,248,0.1)]' 
          : 'text-foreground/40 hover:text-foreground/80 hover:bg-white/5'
      }`}
    >
      <Icon size={18} className={active ? 'text-primary' : 'text-foreground/40 group-hover:text-foreground/80'} />
      <span className="text-sm font-bold tracking-tight">{label}</span>
      {active && <motion.div layoutId="active-pill" className="absolute left-0 w-1 h-6 bg-primary rounded-r-full" />}
    </div>
  );
}

function StatusIndicator({ icon: Icon, label, active }: { icon: any, label: string, active: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Icon size={14} className={active ? 'text-secondary' : 'text-foreground/20'} />
      <div className="flex flex-col">
        <span className="text-[8px] uppercase text-foreground/30 font-black tracking-widest">{label}</span>
        <span className={`text-[9px] font-bold ${active ? 'text-secondary' : 'text-accent'}`}>
          {active ? 'PROTECTED' : 'DISABLED'}
        </span>
      </div>
    </div>
  );
}

function renderModule(id: ModuleId, searchQuery: string, setActiveTab: (id: any) => void, securityStatus: any, setShowWarning: (val: string | null) => void) {
  const handleToolLaunch = async (toolId: string) => {
    if (!securityStatus?.[toolId]?.installed) {
      setShowWarning(toolId);
      return;
    }
    try {
      await fetch(`http://localhost:8000/api/privacy/launch/${toolId}`, { method: 'POST' });
    } catch (e) {
      console.error("Failed to launch tool", e);
    }
  };

  switch (id) {
    case 'home': return <Home onLaunch={handleToolLaunch} />;
    case 'dashboard': return <Dashboard setActiveTab={setActiveTab} />;
    case 'geo': return <GeoMap searchQuery={searchQuery} />;
    case 'osint': return <OSINT searchQuery={searchQuery} />;
    case 'ip': return <ModulePlaceholder title="IP Intelligence" subtitle="Detailed node analysis and trace-routing" />;
    case 'domain': return <ModulePlaceholder title="Domain Analyzer" subtitle="WHOIS, DNS and Risk Scoring" />;
    case 'social': return <ModulePlaceholder title="Social Tracker" subtitle="Username fingerprinting across platforms" />;
    case 'email': return <ModulePlaceholder title="Email Intel" subtitle="Breach detection and association mapping" />;
    case 'privacy': return <ModulePlaceholder title="Privacy Control" subtitle="VPN, TOR and browser isolation management" />;
    case 'reports': return <ModulePlaceholder title="Report Center" subtitle="Generating forensic intelligence reports" />;
    case 'risk': return <ModulePlaceholder title="Risk Analyzer" subtitle="Threat score and scam likelihood assessment" />;
    case 'ai': return <ModulePlaceholder title="AI Analysis Hub" subtitle="Cognitive data interpretation and threat explanation" />;
    case 'wiki': return <ModulePlaceholder title="OSINT Wiki" subtitle="Cybersecurity knowledge base and education" />;
    case 'tools': return <ModulePlaceholder title="Tools Hub" subtitle="Handy utilities and dork generators" />;
    default: return null;
  }
}

function ModulePlaceholder({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="h-full flex flex-col items-center justify-center space-y-4 text-center opacity-40">
      <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center animate-spin-slow">
        <Activity className="text-primary w-10 h-10" />
      </div>
      <div>
        <h2 className="text-3xl font-black tracking-tighter text-white">{title}</h2>
        <p className="text-sm text-primary/60 font-medium uppercase tracking-[0.2em]">{subtitle}</p>
      </div>
      <div className="max-w-md bg-white/5 p-4 rounded-2xl border border-white/5 text-[11px] font-mono leading-relaxed">
        [SYSTEM_LOG]: MODULE_INITIALIZATION_PENDING... <br/>
        [CORE_ENGINE]: WAITING_FOR_DATA_SOURCE_LINK... <br/>
        [STATUS]: STABLE_UI_SHELL_READY
      </div>
    </div>
  );
}
