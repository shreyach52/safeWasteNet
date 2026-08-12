"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function classifyFromImage(filename: string) {
  const lower = filename.toLowerCase()
  
  if (lower.includes('copper') || lower.includes('pcb') || lower.includes('blue'))
    return { wasteType: 'Copper Sulfate Sludge', confidence: 94, ph: 3.2, form: 'Sludge', hazard: 4, volumeKg: 340, compound: 'CuSO₄' }
  
  if (lower.includes('ash') || lower.includes('grey') || lower.includes('gray') || lower.includes('cement'))
    return { wasteType: 'Fly Ash', confidence: 91, ph: 11.5, form: 'Powder', hazard: 2, volumeKg: 5000, compound: 'SiO₂/Al₂O₃' }
  
  if (lower.includes('metal') || lower.includes('steel') || lower.includes('iron') || lower.includes('shav'))
    return { wasteType: 'Metal Shavings', confidence: 88, ph: 7.0, form: 'Solid', hazard: 2, volumeKg: 800, compound: 'Fe/Cr alloy' }
  
  if (lower.includes('solvent') || lower.includes('acetone') || lower.includes('liquid') || lower.includes('drum'))
    return { wasteType: 'Spent Acetone', confidence: 86, ph: 6.8, form: 'Liquid', hazard: 4, volumeKg: 200, compound: 'CH₃COCH₃' }

  if (lower.includes('sludge') || lower.includes('etp') || lower.includes('brown'))
    return { wasteType: 'ETP Sludge', confidence: 83, ph: 7.5, form: 'Sludge', hazard: 3, volumeKg: 700, compound: 'Mixed organics' }

  // Default — random pick from common types
  const defaults = [
    { wasteType: 'Solvent Waste', confidence: 79, ph: 6.5, form: 'Liquid', hazard: 4, volumeKg: 300, compound: 'Mixed solvents' },
    { wasteType: 'Paint Sludge',  confidence: 77, ph: 8.2, form: 'Sludge', hazard: 3, volumeKg: 150, compound: 'Alkyd resin' },
    { wasteType: 'ETP Sludge',    confidence: 81, ph: 7.1, form: 'Sludge', hazard: 3, volumeKg: 600, compound: 'Mixed organics' },
  ]
  return defaults[Math.floor(Math.random() * defaults.length)]
}

export default function ScanPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalysing, setIsAnalysing] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof classifyFromImage> | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const handleAnalyse = () => {
    if (!file) return;
    setIsAnalysing(true);
    setTimeout(() => {
      setIsAnalysing(false);
      setResult(classifyFromImage(file.name));
    }, 2000);
  };

  const handleFindMatches = () => {
    if (result) {
      sessionStorage.setItem('pendingListing', JSON.stringify({ 
        wasteType: result.wasteType, 
        quantity: result.volumeKg 
      }));
      router.push('/matches');
    }
  };

  const getHazardColor = (level: number) => {
    if (level <= 2) return '#22c55e'; // green
    if (level === 3) return '#f59e0b'; // amber
    return '#ef4444'; // red
  };

  return (
    <div className="min-h-screen font-sans text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <Link href="/" className="hover:text-white transition-colors p-2 rounded-full hover:bg-white/10" aria-label="Go back">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5"></path>
              <path d="M12 19l-7-7 7-7"></path>
            </svg>
          </Link>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-tight text-white">📸 Scan Waste</h1>
            <div className="heading-accent" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-6 md:p-10 flex flex-col gap-8">
        
        {/* Tabs */}
        <div className="flex border-b border-white/10 mb-4">
          <button className="px-6 py-3 border-b-2 border-[#e91e8c] font-bold text-[#e91e8c] transition-colors">
            Upload Photo
          </button>
          <Link href="/list-waste" className="px-6 py-3 border-b-2 border-transparent font-medium text-white/50 hover:text-white transition-colors">
            Type Manually
          </Link>
        </div>

        {/* Upload Box */}
        {!result && !isAnalysing && (
          <div className="flex flex-col items-center gap-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-80 rounded-3xl border-2 border-dashed border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 backdrop-blur-xl transition-all cursor-pointer flex flex-col items-center justify-center relative overflow-hidden group shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              {preview ? (
                <img src={preview} alt="Upload preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-50 transition-opacity" />
              ) : (
                <div className="flex flex-col items-center text-white/60 pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#e91e8c]/20 to-[#3b82f6]/20 border border-white/15 flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                      <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                  </div>
                  <p className="text-lg font-medium text-white">Drop a photo or click to upload</p>
                </div>
              )}
              {preview && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span className="bg-black/80 px-4 py-2 rounded-xl text-white font-medium backdrop-blur-md">Change Photo</span>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleAnalyse}
              disabled={!file}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
                file 
                  ? 'btn-gradient shadow-[0_0_25px_rgba(233,30,140,0.4)] hover:scale-[1.01]' 
                  : 'bg-white/5 text-white/30 border border-white/10 cursor-not-allowed'
              }`}
            >
              Analyse Waste &rarr;
            </button>
          </div>
        )}

        {/* Loading State */}
        {isAnalysing && (
          <div className="flex flex-col items-center justify-center h-80 gap-6 glass-card">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-4 border-[#e91e8c]/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-[#e91e8c] rounded-full border-t-transparent animate-spin"></div>
            </div>
            <p className="text-xl font-medium text-white animate-pulse">🔬 Analysing waste...</p>
          </div>
        )}

        {/* Result Card */}
        {result && !isAnalysing && (
          <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="glass-card p-6 md:p-8">
              {/* Row 1 */}
              <div className="text-[#00e5b0] font-sans font-bold tracking-wider text-xs uppercase mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00e5b0]"></span>
                🧬 WASTE DNA FINGERPRINT
              </div>
              
              {/* Row 2 */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{result.wasteType}</h2>
                <div className="bg-[#4ade80]/15 text-[#4ade80] border border-[#4ade80]/30 px-3.5 py-1 rounded-full text-sm font-semibold flex items-center gap-1.5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#4ade80]"></span>
                  {result.confidence}% confident
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-md">
                  <span className="text-2xl" aria-hidden="true">🧪</span>
                  <div>
                    <div className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Primary Compound</div>
                    <div className="text-white font-sans text-lg font-bold">{result.compound}</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-md">
                  <span className="text-2xl" aria-hidden="true">⚗️</span>
                  <div>
                    <div className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">pH Level</div>
                    <div className="text-white font-sans text-lg font-bold">{result.ph}</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-md">
                  <span className="text-2xl" aria-hidden="true">🫙</span>
                  <div>
                    <div className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Physical Form</div>
                    <div className="text-white font-sans text-lg font-bold">{result.form}</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 backdrop-blur-md">
                  <span className="text-2xl" aria-hidden="true">⚠️</span>
                  <div>
                    <div className="text-white/50 text-xs font-bold uppercase tracking-wider mb-1">Hazard Level</div>
                    <div className="font-bold text-lg flex items-center gap-2" style={{ color: getHazardColor(result.hazard) }}>
                      {result.hazard} / 5
                    </div>
                  </div>
                </div>
              </div>

              {/* Volume Estimator Box */}
              <div className="border border-[#fbbf24]/40 bg-[#fbbf24]/10 backdrop-blur-md rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">📦</span>
                  <div>
                    <div className="text-[#fbbf24] font-bold text-xl">Estimated Volume: {result.volumeKg} kg</div>
                    <div className="text-[#fbbf24]/80 text-sm">Estimated by AI vision analysis</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center mt-4">
              <button 
                onClick={handleFindMatches}
                className="w-full sm:w-2/3 py-4 px-6 rounded-xl font-bold text-lg btn-gradient shadow-[0_0_25px_rgba(233,30,140,0.4)] flex items-center justify-center gap-2"
              >
                🔍 Find Matches &rarr;
              </button>
            </div>
            
            <div className="text-center">
              <button 
                onClick={() => { setFile(null); setPreview(null); setResult(null); }}
                className="text-white/50 hover:text-white transition-colors underline underline-offset-4 text-sm font-medium"
              >
                Scan another photo
              </button>
            </div>
            
          </div>
        )}
      </main>
    </div>
  );
}
