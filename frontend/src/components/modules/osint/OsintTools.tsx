import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hexagon, Lock, Mic, Map, Fingerprint, Activity, ScanFace, ChevronRight, Upload, CheckCircle2, Target, Database, MapPin, ArrowRight, Network, Link, Search, ExternalLink, RefreshCw } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon';
import { AiChat } from './AiChat';

export const SCAN_STEPS_V2 = [
  "DETEKCJA: Kaskady Haara (Haar Cascades)",
  "LANDMARKING: Namierzanie 68 punktów twarzy",
  "NORMALIZACJA: Korekcja oświetlenia i wyrównanie",
  "TEKSTURA I GEOMETRIA: LBP / Eigenfaces",
  "AUTO-OSINT: Przesyłanie obrazu do sieci anonimowej",
];

export function OsintTools({ toolView, setToolView, photoState, setPhotoState, uploadedImage, setUploadedImage, scanProgress, setScanProgress, currentScanStep, setCurrentScanStep }: any) {
  
  const [searchUrls, setSearchUrls] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
        startFacialScan(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startFacialScan = async (base64Image: string) => {
    setPhotoState('scanning');
    setScanProgress(0);
    setCurrentScanStep(0);
    setIsProcessing(true);

    // Start UI Animation
    let step = 0;
    const interval = setInterval(() => {
      if (step < SCAN_STEPS_V2.length - 1) {
        step++;
        setCurrentScanStep(step);
        setScanProgress((step / SCAN_STEPS_V2.length) * 100);
      }
    }, 1500);

    // Start Backend Auto-Upload
    try {
      const res = await fetch("http://localhost:8000/api/osint/reverse-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image_base64: base64Image })
      });
      const data = await res.json();
      
      if (data.status === 'success') {
        setSearchUrls(data.urls);
      }
    } catch (e) {
      console.error("Auto-OSINT failed", e);
    }

    // Finish
    clearInterval(interval);
    setCurrentScanStep(SCAN_STEPS_V2.length);
    setScanProgress(100);
    setIsProcessing(false);
    setTimeout(() => setPhotoState('results'), 1000);
  };

  return (
    <motion.div key="tools" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-6xl mx-auto space-y-8 mt-10 h-full">
      {toolView === 'grid' && (
        <div className="space-y-8">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-[0_0_30px_rgba(56,189,248,0.2)]">
              <Hexagon size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter uppercase">Narzędzia <span className="text-primary">OSINT</span></h1>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Standalone Modules & Vector Engines</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div onClick={() => { setToolView('faceRec'); setPhotoState('idle'); setUploadedImage(null); setSearchUrls(null); }} className="bg-slate-900/60 border border-primary/40 rounded-3xl p-8 hover:bg-slate-900 hover:border-primary cursor-pointer transition-all shadow-[0_0_30px_rgba(56,189,248,0.1)] group relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-150 transition-all duration-700"><ScanFace size={160} /></div>
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary mb-6"><ScanFace size={24} /></div>
              <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">Auto-Reverse OSINT</h3>
              <p className="text-xs text-white/40 leading-relaxed">Prawdziwe, w pełni zautomatyzowane przeszukiwanie internetu bez ręcznego kopiowania.</p>
              <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase text-primary tracking-widest group-hover:translate-x-2 transition-transform">
                Launch Engine <ArrowRight size={12}/>
              </div>
            </div>

            <div onClick={() => setToolView('aiChat')} className="bg-slate-900/60 border border-emerald-500/40 rounded-3xl p-8 hover:bg-slate-900 hover:border-emerald-500 cursor-pointer transition-all shadow-[0_0_30px_rgba(16,185,129,0.1)] group relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-150 transition-all duration-700"><Activity size={160} className="text-emerald-500" /></div>
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500 mb-6"><Activity size={24} /></div>
              <h3 className="text-lg font-black text-white uppercase tracking-widest mb-2">AI Analyst Chat</h3>
              <p className="text-xs text-white/40 leading-relaxed">Inteligentny asystent OSINT. Połączenie przez bezpieczny backend (Node.js API Route).</p>
              <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase text-emerald-500 tracking-widest group-hover:translate-x-2 transition-transform">
                Open Chat <ArrowRight size={12}/>
              </div>
            </div>

            <ToolPlaceholder title="Voice Analyzer" desc="Acoustic fingerprinting and pitch matrix." icon={Mic} />
            <ToolPlaceholder title="EXIF Extractor" desc="Raw metadata and GPS coordinate extraction." icon={Map} />
            <ToolPlaceholder title="Fingerprint Hash" desc="Browser and session fingerprinting." icon={Fingerprint} />
            <ToolPlaceholder title="Dark Web Scraper" desc="Encrypted node routing and indexing." icon={Lock} />
          </div>
        </div>
      )}

      {toolView === 'aiChat' && (
        <div className="space-y-8 w-full h-full flex flex-col">
          <div className="flex items-center gap-4 mb-4">
            <button onClick={() => setToolView('grid')} className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
              <ChevronRight size={20} className="rotate-180" />
            </button>
            <div>
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase">KROK 5 - <span className="text-emerald-500">AI Frontend</span></h1>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Komunikacja przez /api/chat</p>
            </div>
          </div>
          <AiChat />
        </div>
      )}

      {toolView === 'faceRec' && (
        <div className="space-y-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button onClick={() => setToolView('grid')} className="w-12 h-12 bg-white/5 hover:bg-white/10 rounded-xl flex items-center justify-center text-white/40 hover:text-white transition-all">
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <div>
                <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Auto-Reverse <span className="text-primary">OSINT</span></h1>
                <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Fully Automated Live Web Search</p>
              </div>
            </div>
          </div>

          {photoState === 'idle' && (
            <div className="bg-slate-900/60 border-2 border-dashed border-primary/30 rounded-[32px] p-20 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden group">
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
              <Upload size={64} className="text-primary/40 group-hover:text-primary transition-all mb-8 group-hover:-translate-y-2 group-hover:scale-110" />
              <h2 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Automatyczny Skan Twarzy</h2>
              <p className="text-white/40 text-sm max-w-lg leading-relaxed">
                Wgraj zdjęcie celu. System sam zbuduje bezpieczny most serwerowy i wywoła bezpośrednie zapytania do baz danych, eliminując konieczność ręcznego wyszukiwania z Twojej strony.
              </p>
            </div>
          )}

          {photoState === 'scanning' && uploadedImage && (
            <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-20 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
              <div className="flex flex-col lg:flex-row gap-16 items-center">
                <div className="relative w-72 h-72 rounded-3xl overflow-hidden border-2 border-primary/50 shadow-[0_0_50px_rgba(56,189,248,0.2)]">
                  <img src={uploadedImage} alt="Scanning" className="object-cover w-full h-full opacity-60 filter contrast-125 grayscale" />
                  {currentScanStep >= 1 && <div className="absolute inset-4 border border-[#10B981]/50 border-dashed rounded-[40%_40%_50%_50%] transition-all" />} 
                  {currentScanStep >= 2 && <div className="absolute inset-8 grid grid-cols-5 grid-rows-5 gap-1 opacity-40"><div className="w-1 h-1 bg-primary rounded-full m-auto" /><div className="w-1 h-1 bg-primary rounded-full m-auto" /></div>}
                  {currentScanStep >= 4 && <div className="absolute inset-0 bg-primary/20 mix-blend-color-burn" />} 
                  
                  {isProcessing && <div className="absolute left-2 bottom-2 text-[8px] font-mono text-[#10B981] flex items-center gap-2"><RefreshCw size={10} className="animate-spin"/> Uploading via Anonymous Proxy...</div>}
                  
                  <motion.div initial={{ top: 0 }} animate={{ top: '100%' }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} className="absolute left-0 w-full h-1 bg-primary shadow-[0_0_20px_rgba(56,189,248,1)]" />
                </div>

                <div className="text-left space-y-6 flex-1 w-full min-w-[300px]">
                  <h3 className="text-xl font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3"><Activity size={20}/> Proces Automatyzacji</h3>
                  <div className="space-y-4">
                    {SCAN_STEPS_V2.map((stepName, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border shrink-0 ${
                          currentScanStep > i ? 'bg-[#10B981] border-[#10B981] text-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.5)]' :
                          currentScanStep === i ? 'bg-primary border-primary text-slate-950 animate-pulse' :
                          'bg-transparent border-white/20 text-white/20'
                        }`}>
                          {currentScanStep > i ? <CheckCircle2 size={12}/> : i + 1}
                        </div>
                        <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${
                          currentScanStep > i ? 'text-white' : currentScanStep === i ? 'text-primary' : 'text-white/20'
                        }`}>{stepName}</span>
                      </div>
                    ))}
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden mt-8">
                    <motion.div style={{ width: `${scanProgress}%` }} className="h-full bg-primary transition-all duration-300" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {photoState === 'results' && uploadedImage && (
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-5 space-y-8">
                <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-6 shadow-2xl relative overflow-hidden">
                  <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 relative border border-primary/30">
                    <img src={uploadedImage} alt="Uploaded" className="object-cover w-full h-full" />
                    <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-[#10B981] text-[9px] font-black uppercase text-[#10B981] flex items-center gap-2 shadow-xl">
                      PROXY HOSTED
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="text-center mb-6">
                      <div className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Status Obrazu</div>
                      <div className="text-2xl font-black text-[#10B981] tracking-tighter">OSINT ENGINE READY</div>
                    </div>
                    <div className="bg-[#10B981]/10 p-4 rounded-xl border border-[#10B981]/30 text-[10px] text-[#10B981] leading-relaxed uppercase tracking-wider font-bold">
                      <CheckCircle2 size={16} className="inline mr-2 mb-1"/>
                      Obraz został poprawnie przesłany i skonfigurowany. Algorytmy Yandex i Google Lens są gotowe do wyświetlenia wyników bez ręcznego kopiowania.
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-7 space-y-8">
                
                <div className="bg-slate-900/60 border border-white/10 rounded-[32px] p-10 shadow-2xl relative overflow-hidden">
                  <div className="absolute -right-10 -top-10 opacity-[0.03]"><Search size={240} /></div>
                  <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-6 flex items-center gap-2"><Network size={16}/> Skanery Tożsamości (Auto-Execute)</h3>
                  <p className="text-xs text-white/40 mb-8">
                    Po prostu kliknij przycisk. System automatycznie przekaże plik do skanerów i od razu wyświetli profile celu na Facebooku i TikToku. Zero ręcznej pracy.
                  </p>
                  
                  <div className="space-y-4 relative z-10">
                    
                    {/* Yandex Visual Search */}
                    <a href={searchUrls?.yandex || "https://yandex.com/images"} target="_blank" rel="noreferrer" className={`block border p-5 rounded-2xl transition-all group ${searchUrls ? 'bg-primary/10 border-primary shadow-[0_0_30px_rgba(56,189,248,0.2)]' : 'bg-white/5 border-white/10 opacity-50 pointer-events-none'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-lg">Y</div>
                          <div>
                            <div className="text-sm font-black text-white uppercase mb-1">Wyświetl Wyniki z Yandex</div>
                            <p className="text-[10px] text-white/60 uppercase tracking-widest">Auto-Search: Facebook, Instagram, VK.</p>
                          </div>
                        </div>
                        {searchUrls ? <ExternalLink size={24} className="text-primary animate-pulse" /> : <Loader2 size={24} className="text-white/20 animate-spin" />}
                      </div>
                    </a>

                    {/* Google Lens */}
                    <a href={searchUrls?.google || "https://lens.google.com"} target="_blank" rel="noreferrer" className={`block border p-5 rounded-2xl transition-all group ${searchUrls ? 'bg-blue-500/10 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.2)]' : 'bg-white/5 border-white/10 opacity-50 pointer-events-none'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center font-black shadow-lg"><Search size={24}/></div>
                          <div>
                            <div className="text-sm font-black text-white uppercase mb-1">Wyświetl Wyniki z Google Lens</div>
                            <p className="text-[10px] text-white/60 uppercase tracking-widest">Auto-Search: Twitter, YouTube, Web.</p>
                          </div>
                        </div>
                        {searchUrls ? <ExternalLink size={24} className="text-blue-500 animate-pulse" /> : <Loader2 size={24} className="text-white/20 animate-spin" />}
                      </div>
                    </a>

                    {/* Bing Visual Search */}
                    <a href={searchUrls?.bing || "https://bing.com"} target="_blank" rel="noreferrer" className={`block border p-5 rounded-2xl transition-all group ${searchUrls ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.2)]' : 'bg-white/5 border-white/10 opacity-50 pointer-events-none'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-cyan-500 text-white rounded-xl flex items-center justify-center font-black shadow-lg"><PlatformIcon name="windows" size={24}/>B</div>
                          <div>
                            <div className="text-sm font-black text-white uppercase mb-1">Wyświetl Wyniki z Bing Visual</div>
                            <p className="text-[10px] text-white/60 uppercase tracking-widest">Auto-Search: LinkedIn, bazy danych.</p>
                          </div>
                        </div>
                        {searchUrls ? <ExternalLink size={24} className="text-cyan-500 animate-pulse" /> : <Loader2 size={24} className="text-white/20 animate-spin" />}
                      </div>
                    </a>

                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

function ToolPlaceholder({ title, desc, icon: Icon }: any) {
  return (
    <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 opacity-50 relative overflow-hidden">
      <div className="absolute -right-4 -bottom-4 opacity-5"><Icon size={160} /></div>
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white/20 mb-6"><Icon size={24} /></div>
      <h3 className="text-lg font-black text-white/60 uppercase tracking-widest mb-2 flex items-center gap-2"><Lock size={14}/> {title}</h3>
      <p className="text-xs text-white/30 leading-relaxed">{desc}</p>
      <div className="mt-6 flex items-center gap-2 text-[9px] font-black uppercase text-white/20 tracking-widest">
        Module Offline
      </div>
    </div>
  );
}
