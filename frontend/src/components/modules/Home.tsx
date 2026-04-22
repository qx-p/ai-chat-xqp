'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Globe,
  Shield,
  Lock,
  Database,
  Terminal,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

export default function Home({ onLaunch }: { onLaunch: (id: string) => void }) {
  return (
    <div className="p-12 space-y-12 max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-6xl font-black text-white tracking-tighter uppercase"
        >
          QXPOSIT <span className="text-primary">CORE</span>
        </motion.h1>
        <p className="text-white/40 text-lg font-medium tracking-widest uppercase">Cyber Intelligence & Privacy Control Center</p>
      </div>

      {/* Main Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <LinkCard 
          icon={Globe} 
          title="Firefox" 
          desc="Secure & Hardened Web Browser" 
          color="text-orange-500" 
          tag="SECURE_BROWSE"
          onClick={() => onLaunch('firefox')}
        />
        <LinkCard 
          icon={Shield} 
          title="Tor Browser" 
          desc="Anonymous Onion Routing" 
          color="text-purple-500" 
          tag="DARK_NET"
          onClick={() => onLaunch('tor')}
        />
        <LinkCard 
          icon={Lock} 
          title="VPN Tunnel" 
          desc="Encrypted Traffic Protection" 
          color="text-blue-500" 
          tag="IP_OBFUSCATION"
          onClick={() => onLaunch('protonvpn')}
        />
        <LinkCard 
          icon={Database} 
          title="My GitHub" 
          desc="Source Code & Documentation" 
          color="text-white" 
          tag="REPO_ACCESS"
          onClick={() => window.open('https://github.com', '_blank')}
        />
        <LinkCard 
          icon={MessageSquare} 
          title="Telegram" 
          desc="Intelligence & Support Channel" 
          color="text-sky-500" 
          tag="COMMS_LINK"
          onClick={() => window.open('https://t.me', '_blank')}
        />
        
        {/* System Terminal Card */}
        <div className="bg-black/40 border border-white/5 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden group">
          <div className="flex items-center gap-2 mb-6">
            <Terminal size={18} className="text-primary" />
            <span className="text-xs font-black text-white/20 uppercase">System_State</span>
          </div>
          <div className="font-mono text-[10px] text-primary space-y-1">
            <p className="animate-pulse">{">"} READY_FOR_DEPLOYMENT</p>
            <p className="opacity-40">{">"} ENCRYPTION_ACTIVE</p>
            <p className="opacity-40">{">"} ALL_MODULES_LOADED</p>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-12 border-t border-white/5 flex justify-between items-center text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
        <span>QXPOSIT Intelligence v1.0.4</span>
        <div className="flex gap-6">
          <span className="text-primary">Operational Status: Green</span>
          <span>Security Level: Maximum</span>
        </div>
      </div>
    </div>
  );
}

function LinkCard({ icon: Icon, title, desc, color, tag, onClick }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, translateY: -5 }}
      onClick={onClick}
      className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-md hover:border-primary/30 transition-all cursor-pointer group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors`}>
          <Icon size={24} className={color} />
        </div>
        <span className="text-[9px] font-black text-white/10 uppercase tracking-widest">{tag}</span>
      </div>
      <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tight">{title}</h3>
      <p className="text-white/40 text-xs leading-relaxed mb-6">{desc}</p>
      <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Initialize Module <ExternalLink size={12} />
      </div>
    </motion.div>
  );
}
