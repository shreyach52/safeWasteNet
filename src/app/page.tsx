"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Recycle, IndianRupee } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [divertedKg, setDivertedKg] = useState(12400);
  const [co2Saved, setCo2Saved] = useState(10400);
  const [inrRecovered, setInrRecovered] = useState(384000);

  useEffect(() => {
    const interval = setInterval(() => {
      const incKg = Math.floor(Math.random() * 5) + 1;
      setDivertedKg(prev => prev + incKg);
      setCo2Saved(prev => prev + Math.floor(incKg * 2.1));
      setInrRecovered(prev => prev + Math.floor(incKg * 12));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto space-y-8"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold border border-white/20 backdrop-blur-md shadow-lg mb-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e91e8c] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e91e8c]"></span>
          </span>
          Live Exchange Ecosystem
        </div>

        <div className="flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight text-white">
            Turn Pollution Into Profit
          </h1>
          <div className="heading-accent" />
        </div>
        
        <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
          The AI-powered industrial waste brokerage platform. One factory's chemical waste becomes another factory's raw material.
        </p>

        <div className="pt-6 pb-10 flex justify-center">
          <Button 
            variant="accent" 
            size="lg" 
            className="h-14 px-10 text-lg rounded-xl group shadow-[0_0_30px_rgba(233,30,140,0.4)]"
            onClick={() => router.push('/list-waste')}
          >
            List Your Waste
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10">
          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-3xl bg-white/6 border border-white/12 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/25 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#00e5b0]/15 border border-[#00e5b0]/30 flex items-center justify-center mx-auto mb-4">
              <Recycle className="h-6 w-6 text-[#00e5b0]" />
            </div>
            <h3 className="text-3xl font-bold text-white font-sans">
              {divertedKg.toLocaleString('en-IN')} <span className="text-base text-white/50 font-normal">kg</span>
            </h3>
            <p className="text-xs text-white/60 mt-2 font-medium">Diverted from landfill</p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-3xl bg-white/6 border border-white/12 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/25 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#4ade80]/15 border border-[#4ade80]/30 flex items-center justify-center mx-auto mb-4">
              <Leaf className="h-6 w-6 text-[#4ade80]" />
            </div>
            <h3 className="text-3xl font-bold text-white font-sans">
              {co2Saved.toLocaleString('en-IN')} <span className="text-base text-white/50 font-normal">kg</span>
            </h3>
            <p className="text-xs text-white/60 mt-2 font-medium">CO₂ Emissions Saved</p>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.03 }}
            className="p-6 rounded-3xl bg-white/6 border border-white/12 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/25 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#fbbf24]/15 border border-[#fbbf24]/30 flex items-center justify-center mx-auto mb-4">
              <IndianRupee className="h-6 w-6 text-[#fbbf24]" />
            </div>
            <h3 className="text-3xl font-bold text-white font-sans">
              ₹{inrRecovered.toLocaleString('en-IN')}
            </h3>
            <p className="text-xs text-white/60 mt-2 font-medium">Value Recovered</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
