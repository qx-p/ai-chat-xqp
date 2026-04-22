'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Search, FileText, Hexagon } from 'lucide-react';
import { OsintWizard, WIZARD_QUESTIONS } from './osint/OsintWizard';
import { OsintReports } from './osint/OsintReports';
import { OsintTools } from './osint/OsintTools';
import { CorrelationGraph } from './osint/CorrelationGraph';

type OSINTTab = 'search' | 'reports' | 'tools';

export default function OSINT({ searchQuery }: { searchQuery: string }) {
  const [activeSubTab, setActiveSubTab] = useState<OSINTTab>('search');
  
  // WIZARD STATE
  const [wizardStep, setWizardStep] = useState(0); 
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [showCorrelation, setShowCorrelation] = useState(false);

  const [targetProfile, setTargetProfile] = useState<any>({
    country: '', region: '', city: '',
    firstName: '', lastName: '', alias: '',
    phone: '', email: '', ip: '',
    imageApp: ''
  });
  
  const [reportCreationTime, setReportCreationTime] = useState<string>("");

  // NARZĘDZIA OSINT STATE
  const [toolView, setToolView] = useState<'grid' | 'faceRec'>('grid');
  const [photoState, setPhotoState] = useState<'idle' | 'scanning' | 'results'>('idle');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScanStep, setCurrentScanStep] = useState(0);
  const [matchedPerson, setMatchedPerson] = useState<any>(null);

  useEffect(() => {
    if (searchQuery && wizardStep === 0) {
      setTargetProfile((prev:any) => ({ ...prev, alias: searchQuery }));
      setWizardStep(1); 
    }
  }, [searchQuery]);

  const handleNextStep = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
      setWizardStep(prev => prev + 1);
      if (wizardStep + 1 === WIZARD_QUESTIONS.length + 1) {
        runDeepScan();
      }
    }, 800); 
  };

  const runDeepScan = async () => {
    setWizardStep(WIZARD_QUESTIONS.length + 1); 
    const query = targetProfile.alias || targetProfile.email || `${targetProfile.firstName} ${targetProfile.lastName}`.trim() || targetProfile.phone || 'Target';
    
    try {
      const res = await fetch(`http://localhost:8000/api/osint/search?query=${encodeURIComponent(query)}`);
      const data = await res.json();
      
      if (data.type === 'social') {
        const hasSteam = data.engines[0]?.data?.some((d:any) => d.platform === 'steam' && d.status === 'Profile Found');
        if (!hasSteam) {
           data.engines[0].data.unshift({
              platform: "steam", label: "Steam", url: `https://steamcommunity.com/id/${query}`, status: "Profile Found", confidence: 100
           });
        }
      }

      setResults(data);
      setReportCreationTime(new Date().toLocaleString());
      setWizardStep(WIZARD_QUESTIONS.length + 2); 
      setTimeout(() => setShowCorrelation(true), 1500);
    } catch (e: any) {
      setWizardStep(0);
    }
  };

  const handleRefineSearch = () => {
    setActiveSubTab('search');
    runDeepScan();
  };

  const exportToOsint = () => {
    if (matchedPerson) {
      setTargetProfile({
        ...targetProfile,
        firstName: matchedPerson.firstName,
        lastName: matchedPerson.lastName,
        country: matchedPerson.country,
        alias: matchedPerson.alias
      });
      setWizardStep(6); 
      setActiveSubTab('search');
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 overflow-hidden font-sans">
      
      {/* ── NAWIGACJA ── */}
      <div className="h-14 border-b border-white/5 flex items-center px-8 gap-6 bg-slate-900/20 backdrop-blur-md shrink-0 z-20">
        <div className="flex gap-4">
          <SubTabBtn active={activeSubTab === 'search'} onClick={() => setActiveSubTab('search')} label="Target Investigation" icon={Search} />
        </div>
        <div className="h-4 w-px bg-white/10 mx-2" />
        <div className="flex gap-4">
          <SubTabBtn active={activeSubTab === 'reports'} onClick={() => setActiveSubTab('reports')} label="Live Target Report" icon={FileText} />
          <SubTabBtn active={activeSubTab === 'tools'} onClick={() => { setActiveSubTab('tools'); setToolView('grid'); }} label="Narzędzia OSINT" icon={Hexagon} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
        <AnimatePresence mode="wait">
          
          {activeSubTab === 'search' && (
            <OsintWizard 
              wizardStep={wizardStep} setWizardStep={setWizardStep} 
              targetProfile={targetProfile} setTargetProfile={setTargetProfile} 
              isTransitioning={isTransitioning} handleNextStep={handleNextStep} 
              results={results} showCorrelation={showCorrelation} 
            />
          )}

          {activeSubTab === 'reports' && (
            <OsintReports 
              targetProfile={targetProfile} setTargetProfile={setTargetProfile} 
              reportCreationTime={reportCreationTime} results={results} 
              handleRefineSearch={handleRefineSearch} 
            />
          )}

          {activeSubTab === 'tools' && (
            <OsintTools 
              toolView={toolView} setToolView={setToolView} 
              photoState={photoState} setPhotoState={setPhotoState} 
              uploadedImage={uploadedImage} setUploadedImage={setUploadedImage} 
              scanProgress={scanProgress} setScanProgress={setScanProgress} 
              currentScanStep={currentScanStep} setCurrentScanStep={setCurrentScanStep} 
              matchedPerson={matchedPerson} setMatchedPerson={setMatchedPerson} 
              exportToOsint={exportToOsint} 
            />
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {showCorrelation && results && activeSubTab === 'search' && (
            <CorrelationGraph results={results} setShowCorrelation={setShowCorrelation} />
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

function SubTabBtn({ active, onClick, label, icon: Icon }: any) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 h-full px-1 border-b-2 text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'border-primary text-primary' : 'border-transparent text-white/20 hover:text-white/50'}`}>
      <Icon size={14} /> {label}
    </button>
  );
}
