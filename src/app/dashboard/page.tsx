"use client";
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Card, CardContent } from '@/components/ui/card';
import { Leaf, IndianRupee, Bell } from 'lucide-react';
import factories from '@/data/factories.json';
import { motion } from 'framer-motion';
import CircularityScoreWidget from '@/components/CircularityScoreWidget';

const DashboardMap = dynamic(() => import('@/components/DashboardMap'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-surface animate-pulse rounded-xl border border-teal-accent/20 flex items-center justify-center">Loading Map...</div>
});

const sourceLat = 21.1702; // Surat
const sourceLon = 72.8311;

export default function Dashboard() {
  const [matches, setMatches] = useState<any[]>([]);
  const [co2Saved, setCo2Saved] = useState(10740);
  const [inrRecovered, setInrRecovered] = useState(384289);
  const [alerts, setAlerts] = useState<string[]>([]);

  useEffect(() => {
    // Mock user's matches
    const sorted = [...factories].sort((a, b) => b.lat - a.lat).slice(0, 5);
    setMatches(sorted);

    // Simulate match alerts
    const timer = setTimeout(() => {
      setAlerts(['New match found! Apex Chemicals needs your Spent Solvent.']);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col p-6 space-y-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col">
        <h1 className="text-3xl font-sans font-bold text-white">Factory <span className="bg-gradient-to-r from-[#e91e8c] to-[#3b82f6] bg-clip-text text-transparent">Dashboard</span></h1>
        <div className="heading-accent" />
      </div>
      
      {/* Top Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-1">CO₂ Emissions Saved</p>
              <h3 className="text-3xl font-bold text-[#4ade80]">
                {co2Saved.toLocaleString('en-IN')} <span className="text-sm font-normal text-white/50">kg</span>
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#4ade80]/15 border border-[#4ade80]/30 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-[#4ade80]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/60 mb-1">Value Recovered</p>
              <h3 className="text-3xl font-bold text-[#fbbf24]">
                ₹{inrRecovered.toLocaleString('en-IN')}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#fbbf24]/15 border border-[#fbbf24]/30 flex items-center justify-center">
              <IndianRupee className="w-6 h-6 text-[#fbbf24]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 flex items-center justify-center relative w-full h-[120px]">
            <CircularityScoreWidget score={78} />
          </CardContent>
        </Card>
      </div>

      {alerts.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/8 border border-[#fbbf24]/40 text-[#fbbf24] p-4 rounded-2xl backdrop-blur-xl flex items-center gap-3 shadow-lg"
        >
          <Bell className="w-5 h-5 animate-bounce text-[#fbbf24]" />
          <p className="font-sans text-sm font-medium text-white">{alerts[0]}</p>
        </motion.div>
      )}

      {/* Main Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-[500px]">
        
        {/* Left Panel: Matches */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-[600px]">
          
          <div style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(251,191,36,0.3)', borderRadius:20, padding:'18px 20px', marginBottom:24, backdropFilter:'blur(16px)' }}>
            <div style={{ fontSize:11, color:'#fbbf24', fontWeight:800, marginBottom:10, letterSpacing:1 }}>⏳ PENDING VERIFICATION</div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div>
                <div style={{ fontWeight:700, color:'#ffffff' }}>Metal Shavings → Rajasthan Cement Corp</div>
                <div style={{ fontSize:12, color:'rgba(255,255,255,0.6)', marginTop:2 }}>Inspector assigned · Code: WXINSP4F2A · Awaiting on-site check</div>
              </div>
              <span style={{ background:'rgba(251,191,36,0.15)', color:'#fbbf24', border:'1px solid rgba(251,191,36,0.4)', borderRadius:20, padding:'4px 12px', fontSize:11, fontWeight:700 }}>PENDING</span>
            </div>
          </div>

          <h3 className="font-sans font-bold text-lg mb-4 text-white/80">Active Deals</h3>
          {matches.map((m, idx) => (
            <motion.div key={m.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx*0.1 }}>
              <Card className="hover:border-white/30 transition-all cursor-pointer group">
                <CardContent className="p-5">
                  <h4 className="font-bold text-white group-hover:text-[#00e5b0] transition-colors">{m.name}</h4>
                  <div className="text-xs text-white/60 font-sans mt-2 space-y-1">
                    <p>Location: {m.city}</p>
                    <p>Wants: {m.waste_in.join(', ')}</p>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <span className="bg-white/10 text-white/90 border border-white/20 px-3 py-1 rounded-full text-[10px] uppercase font-bold">
                      Symbiosis
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Right Panel: Map */}
        <div className="lg:col-span-2 relative h-[600px] rounded-3xl overflow-hidden border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <DashboardMap source={{lat: sourceLat, lon: sourceLon}} matches={matches} />
        </div>

      </div>
    </div>
  );
}
