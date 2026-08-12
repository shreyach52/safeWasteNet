"use client";

import React from 'react';
import Link from 'next/link';

export default function CertificatePage() {
  return (
    <div style={{ minHeight:'100vh', color:'#ffffff', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:20, fontFamily:'Space Grotesk, sans-serif' }}>
      <div style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:24, padding:40, maxWidth:600, width:'100%', textAlign:'center', backdropFilter:'blur(20px)', boxShadow:'0 8px 32px rgba(0,0,0,0.4)' }}>
        <h1 style={{ color:'#00e5b0', fontSize:32, marginBottom:16, fontWeight:800 }}>📜 Digital Certificate</h1>
        
        <p style={{ color:'rgba(255,255,255,0.7)', marginBottom:24, lineHeight:1.6 }}>
          This WasteExchange certificate officially documents the legal transfer and recycling of industrial waste materials.
        </p>
        
        <div style={{ border:'1px solid rgba(0,229,176,0.3)', background:'rgba(0,229,176,0.06)', padding:20, borderRadius:16, marginBottom:20, backdropFilter:'blur(12px)' }}>
           <h3 style={{ color:'#00e5b0', fontSize:18, fontWeight:800 }}>ChemSafe™ Verified Linkage</h3>
           <p style={{ fontSize:12, color:'rgba(255,255,255,0.6)', marginTop:8 }}>The materials have been computationally modeled and marked compliant for symbiosis.</p>
        </div>

        {/* STEP 3 Injection */}
        <div style={{ background:'rgba(74,222,128,0.08)', border:'2px solid rgba(74,222,128,0.4)', borderRadius:16, padding:'14px 18px', textAlign:'center', marginTop:12, backdropFilter:'blur(12px)' }}>
          <div style={{ fontSize:14, fontWeight:800, color:'#4ade80', letterSpacing:2 }}>🛡️ INSPECTOR VERIFIED</div>
          <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginTop:4 }}>Physical verification completed by certified WasteXchange field inspector</div>
        </div>

        <div style={{ marginTop:40 }}>
           <Link href="/dashboard">
             <button style={{ background:'linear-gradient(90deg,#00e5b0,#4ade80)', color:'#0d1318', padding:'12px 28px', borderRadius:12, border:'none', fontWeight:800, cursor:'pointer', fontSize:14, boxShadow:'0 0 20px rgba(0,229,176,0.3)' }}>
               Back to Dashboard
             </button>
           </Link>
        </div>
      </div>
    </div>
  );
}
