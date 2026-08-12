"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Leaf, AlertTriangle, Scale, MapPin } from 'lucide-react';
import wasteTypes from '@/data/waste_types.json';

export default function ListWastePage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    factoryName: '',
    waste_type: '',
    hazard_level: '1',
    volume_kg: '',
    pincode: ''
  });
  const [loading, setLoading] = useState(false);
  const [types, setTypes] = useState<any[]>([]);

  useEffect(() => {
    // Just a sample for the dropdown
    setTypes(wasteTypes.slice(0, 20));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          waste_type: formData.waste_type,
          hazard_level: Number(formData.hazard_level),
          volume_kg: Number(formData.volume_kg),
          pincode: formData.pincode
        })
      });
      
      const data = await res.json();
      sessionStorage.setItem('current_waste', JSON.stringify(data.canonical_waste_object));
      router.push('/matches');
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 max-w-2xl mx-auto w-full p-6 py-12">
      <Card className="glass-card border-white/15 p-4 sm:p-8">
        <CardHeader className="text-center pb-8 border-b border-white/10 mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#e91e8c] to-[#3b82f6] flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(233,30,140,0.4)]">
            <Leaf className="w-8 h-8 text-white" />
          </div>
          <div className="flex flex-col items-center">
            <CardTitle className="text-3xl font-sans font-bold text-white">List Your Waste</CardTitle>
            <div className="heading-accent" />
          </div>
          <p className="text-white/60 mt-3 font-sans text-sm">Turn your byproduct into a verified resource</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70">Factory Name</label>
              <input 
                required
                className="glass-input text-white"
                placeholder="e.g. Apex Manufacturing"
                value={formData.factoryName}
                onChange={e => setFormData({...formData, factoryName: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70">Waste Type</label>
              <select 
                required
                className="glass-input text-white"
                value={formData.waste_type}
                onChange={e => setFormData({...formData, waste_type: e.target.value})}
              >
                <option value="" disabled className="bg-[#1a1440] text-white/60">Select material...</option>
                {types.map(t => (
                  <option key={t.id} value={t.name} className="bg-[#1a1440] text-white">{t.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[#e91e8c]" /> Volume (kg)
                </label>
                <input 
                  type="number"
                  required
                  min="1"
                  className="glass-input text-white"
                  placeholder="e.g. 500"
                  value={formData.volume_kg}
                  onChange={e => setFormData({...formData, volume_kg: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#3b82f6]" /> Location Pincode
                </label>
                <input 
                  required
                  pattern="[0-9]{6}"
                  className="glass-input text-white"
                  placeholder="e.g. 395003"
                  value={formData.pincode}
                  onChange={e => setFormData({...formData, pincode: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#fbbf24]" /> Hazard Level
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setFormData({...formData, hazard_level: level.toString()})}
                    className={`p-3.5 rounded-xl border text-center font-sans font-bold text-sm transition-all duration-200 ${
                      formData.hazard_level === level.toString() 
                        ? 'bg-gradient-to-r from-[#e91e8c]/30 to-[#3b82f6]/30 border-[#e91e8c] text-white shadow-[0_0_15px_rgba(233,30,140,0.3)]' 
                        : 'bg-white/5 border-white/10 hover:border-white/20 text-white/60 hover:text-white'
                    }`}
                  >
                    Class {level}
                  </button>
                ))}
              </div>
            </div>

            <Button 
              type="submit" 
              variant="accent" 
              className="w-full h-14 text-base font-bold mt-6 shadow-[0_0_25px_rgba(233,30,140,0.4)]"
              disabled={loading}
            >
              {loading ? (
                <span className="animate-pulse">Classifying...</span>
              ) : (
                'Classify & Find Matches'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
