'use client';

import React, { useState } from 'react';
import { Shield, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulation
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md p-8 glass rounded-2xl relative z-10"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-4 border border-primary/30 glow-blue">
            <Shield className="text-primary w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold glow-text-blue tracking-tight">QXPOSIT</h1>
          <p className="text-foreground/60 text-sm mt-1">Intelligence. Reconnaissance. Security.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80 ml-1">Username / Email</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
              <input 
                type="text" 
                placeholder="Enter your identity"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary/50 transition-all placeholder:text-white/20"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground/80 ml-1">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/40" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-3 pl-11 pr-12 focus:outline-none focus:border-primary/50 transition-all placeholder:text-white/20"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs px-1">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-slate-900 accent-primary" />
              <span className="text-foreground/60 group-hover:text-foreground/90 transition-colors">Remember this station</span>
            </label>
            <a href="#" className="text-primary/80 hover:text-primary transition-colors">Forgot key?</a>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-slate-950 font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-50"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Initialize Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-sm text-foreground/40">
            Request clearance? <a href="#" className="text-secondary hover:underline">Contact Administrator</a>
          </p>
        </div>
      </motion.div>

      {/* Footer Status */}
      <div className="absolute bottom-4 left-0 w-full text-center text-[10px] uppercase tracking-[0.2em] text-foreground/20">
        System Status: Operational // Secure Terminal v1.0.0
      </div>
    </main>
  );
}
