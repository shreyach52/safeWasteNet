'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const FACTORIES = [
  { rank:1, name:'Bharat Steel Works',       city:'Pune',      state:'MH', industry:'Steel',       kgDiverted:12400, co2Saved:14880, inrRecovered:126480, deals:18, badge:'🥇', trend:'↑' },
  { rank:2, name:'Gujarat Solvent Recyclers', city:'Vadodara',  state:'GJ', industry:'Chemical',    kgDiverted:9800,  co2Saved:31360, inrRecovered:98000,  deals:14, badge:'🥈', trend:'↑' },
  { rank:3, name:'NovaChem Electronics',      city:'Bengaluru', state:'KA', industry:'Electronics', kgDiverted:8200,  co2Saved:17220, inrRecovered:69700,  deals:11, badge:'🥉', trend:'↓' },
  { rank:4, name:'Indo Auto Components',      city:'Chennai',   state:'TN', industry:'Auto',        kgDiverted:7600,  co2Saved:9120,  inrRecovered:64600,  deals:9,  badge:'',   trend:'↑' },
  { rank:5, name:'Kiran Chemicals Ltd',       city:'Mumbai',    state:'MH', industry:'Chemical',    kgDiverted:6100,  co2Saved:17080, inrRecovered:51850,  deals:8,  badge:'',   trend:'→' },
  { rank:6, name:'PharmaGen Industries',      city:'Hyderabad', state:'TS', industry:'Pharma',      kgDiverted:4900,  co2Saved:15680, inrRecovered:41650,  deals:7,  badge:'',   trend:'↑' },
  { rank:7, name:'Textronics Fabric Co.',     city:'Surat',     state:'GJ', industry:'Textile',     kgDiverted:3800,  co2Saved:9880,  inrRecovered:32300,  deals:5,  badge:'',   trend:'↓' },
  { rank:8, name:'Rajasthan Cement Corp',     city:'Jaipur',    state:'RJ', industry:'Cement',      kgDiverted:2900,  co2Saved:2610,  inrRecovered:24650,  deals:4,  badge:'',   trend:'→' },
]

const CITIES = [
  { rank:1, city:'Mumbai',    state:'MH', factories:24, kgDiverted:48200, co2Saved:144600, circularityScore:87, badge:'🥇', trend:'↑' },
  { rank:2, city:'Pune',      state:'MH', factories:18, kgDiverted:38900, co2Saved:116700, circularityScore:81, badge:'🥈', trend:'↑' },
  { rank:3, city:'Bengaluru', state:'KA', factories:21, kgDiverted:34100, co2Saved:102300, circularityScore:76, badge:'🥉', trend:'↑' },
  { rank:4, city:'Surat',     state:'GJ', factories:16, kgDiverted:28700, co2Saved:86100,  circularityScore:71, badge:'',   trend:'↓' },
  { rank:5, city:'Chennai',   state:'TN', factories:14, kgDiverted:22400, co2Saved:67200,  circularityScore:65, badge:'',   trend:'→' },
  { rank:6, city:'Hyderabad', state:'TS', factories:12, kgDiverted:18900, co2Saved:56700,  circularityScore:61, badge:'',   trend:'↑' },
  { rank:7, city:'Jaipur',    state:'RJ', factories:9,  kgDiverted:12300, co2Saved:36900,  circularityScore:54, badge:'',   trend:'→' },
  { rank:8, city:'Vadodara',  state:'GJ', factories:8,  kgDiverted:9800,  co2Saved:29400,  circularityScore:49, badge:'',   trend:'↓' },
]

function ScoreBar({ score, max, color }: { score:number; max:number; color:string }) {
  return (
    <div style={{ background:'#111820', borderRadius:4, height:6, width:80, overflow:'hidden' }}>
      <div style={{ height:'100%', borderRadius:4, background:color, width:`${(score/max)*100}%`, transition:'width 0.5s' }} />
    </div>
  )
}

export default function LeaderboardPage() {
  const router = useRouter()
  const [tab, setTab] = useState<'factory'|'city'>('factory')
  const [sortBy, setSortBy] = useState<'kg'|'co2'|'inr'>('kg')
  const [copied, setCopied] = useState(false)

  function copyLink() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const sorted = [...FACTORIES].sort((a,b) =>
    sortBy === 'kg' ? b.kgDiverted - a.kgDiverted :
    sortBy === 'co2' ? b.co2Saved - a.co2Saved :
    b.inrRecovered - a.inrRecovered
  ).map((f,i) => ({ ...f, rank:i+1 }))

  const trendColor = (t:string) => t==='↑'?'#4ade80':t==='↓'?'#fb7185':'#64748b'

  return (
    <div style={{ minHeight:'100vh', paddingBottom:60 }}>

      {/* Header */}
      <div style={{ padding:'16px 24px', borderBottom:'1px solid rgba(255,255,255,0.1)', background:'rgba(255,255,255,0.03)', backdropFilter:'blur(16px)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={() => router.push('/dashboard')} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.7)', cursor:'pointer', fontSize:20 }}>←</button>
          <div>
            <div style={{ color:'#ffffff', fontWeight:800, fontSize:18, fontFamily:'Space Grotesk, sans-serif' }}>🏆 City Circularity Leaderboard</div>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>Live · Public · Updated every hour</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'#4ade80', boxShadow:'0 0 8px #4ade80' }} />
          <span style={{ fontSize:12, color:'#4ade80', fontWeight:700 }}>LIVE</span>
          <button onClick={copyLink} style={{ background:'rgba(255,255,255,0.1)', color: copied?'#4ade80':'#ffffff', border:'1px solid rgba(255,255,255,0.15)', padding:'8px 16px', borderRadius:12, cursor:'pointer', fontWeight:700, fontSize:12, backdropFilter:'blur(12px)' }}>
            {copied ? '✅ Copied!' : '🔗 Share Link'}
          </button>
        </div>
      </div>

      <div style={{ maxWidth:860, margin:'0 auto', padding:'24px 20px' }}>

        {/* Platform totals */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:24 }}>
          {[
            { val:'55,600 kg', label:'Total Diverted',    color:'#00e5b0' },
            { val:'108 t CO₂', label:'Carbon Saved',      color:'#4ade80' },
            { val:'₹5.08L',    label:'Value Recovered',   color:'#fbbf24' },
            { val:'76 deals',  label:'Completed Deals',   color:'#a78bfa' },
          ].map(s => (
            <div key={s.label} style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:16, padding:'16px', textAlign:'center', backdropFilter:'blur(16px)', boxShadow:'0 4px 20px rgba(0,0,0,0.3)' }}>
              <div style={{ fontWeight:800, fontSize:17, color:s.color, fontFamily:'Space Grotesk, sans-serif' }}>{s.val}</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)', marginTop:4, fontWeight:600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display:'flex', gap:10, marginBottom:20 }}>
          {(['factory','city'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background: tab===t ? 'linear-gradient(90deg, #e91e8c, #3b82f6)' : 'rgba(255,255,255,0.06)', color: '#ffffff', border: tab===t ? 'none' : '1px solid rgba(255,255,255,0.12)', padding:'10px 24px', borderRadius:12, cursor:'pointer', fontWeight:700, fontSize:13, textTransform:'capitalize', backdropFilter:'blur(16px)', boxShadow: tab===t ? '0 0 20px rgba(233,30,140,0.4)' : 'none' }}>
              {t === 'factory' ? '🏭 Factory Rankings' : '🏙️ City Rankings'}
            </button>
          ))}
        </div>

        {/* FACTORY TAB */}
        {tab === 'factory' && (
          <>
            {/* Sort */}
            <div style={{ display:'flex', gap:8, marginBottom:16, alignItems:'center' }}>
              <span style={{ fontSize:12, color:'rgba(255,255,255,0.5)' }}>Sort by:</span>
              {[{key:'kg',label:'kg Diverted'},{key:'co2',label:'CO₂ Saved'},{key:'inr',label:'₹ Recovered'}].map(s => (
                <button key={s.key} onClick={() => setSortBy(s.key as any)} style={{ background: sortBy===s.key?'rgba(255,255,255,0.15)':'transparent', color: sortBy===s.key?'#ffffff':'rgba(255,255,255,0.6)', border:`1px solid ${sortBy===s.key?'rgba(255,255,255,0.3)':'rgba(255,255,255,0.1)'}`, padding:'6px 14px', borderRadius:20, cursor:'pointer', fontSize:12, fontWeight: sortBy===s.key?700:400 }}>
                  {s.label}
                </button>
              ))}
            </div>

            {/* Factory rows */}
            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {sorted.map((f, i) => (
                <div key={f.name} style={{ background:'rgba(255,255,255,0.06)', border:`1px solid ${i<3?'rgba(233,30,140,0.4)':'rgba(255,255,255,0.12)'}`, borderRadius:16, padding:'14px 20px', display:'flex', alignItems:'center', gap:16, backdropFilter:'blur(16px)', boxShadow:'0 4px 20px rgba(0,0,0,0.3)' }}>

                  {/* Rank */}
                  <div style={{ width:32, textAlign:'center', flexShrink:0 }}>
                    {f.badge ? (
                      <span style={{ fontSize:22 }}>{f.badge}</span>
                    ) : (
                      <span style={{ fontSize:15, fontWeight:800, color:'rgba(255,255,255,0.5)' }}>#{f.rank}</span>
                    )}
                  </div>

                  {/* Name + meta */}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                      <span style={{ fontWeight:800, fontSize:15, color:'#ffffff', fontFamily:'Space Grotesk, sans-serif' }}>{f.name}</span>
                      <span style={{ fontSize:14, color:trendColor(f.trend), fontWeight:700 }}>{f.trend}</span>
                    </div>
                    <div style={{ fontSize:12, color:'rgba(255,255,255,0.5)' }}>{f.city}, {f.state} · {f.industry} · {f.deals} deals</div>
                  </div>

                  {/* Metrics */}
                  <div style={{ display:'flex', gap:20, flexShrink:0 }}>
                    <div style={{ textAlign:'center' }}>
                      <div style={{ fontWeight:800, color:'#00e5b0', fontSize:13 }}>{f.kgDiverted.toLocaleString()}</div>
                      <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)' }}>kg diverted</div>
                      <ScoreBar score={f.kgDiverted} max={12400} color='#00e5b0' />
                    </div>
                    <div style={{ textAlign:'center' }}>
                      <div style={{ fontWeight:800, color:'#4ade80', fontSize:13 }}>{f.co2Saved.toLocaleString()}</div>
                      <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)' }}>kg CO₂</div>
                      <ScoreBar score={f.co2Saved} max={31360} color='#4ade80' />
                    </div>
                    <div style={{ textAlign:'center' }}>
                      <div style={{ fontWeight:800, color:'#fbbf24', fontSize:13 }}>₹{(f.inrRecovered/1000).toFixed(0)}k</div>
                      <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)' }}>recovered</div>
                      <ScoreBar score={f.inrRecovered} max={126480} color='#fbbf24' />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* CITY TAB */}
        {tab === 'city' && (
          <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
            {CITIES.map((c, i) => (
              <div key={c.city} style={{ background:'rgba(255,255,255,0.06)', border:`1px solid ${i<3?'rgba(233,30,140,0.4)':'rgba(255,255,255,0.12)'}`, borderRadius:16, padding:'14px 20px', display:'flex', alignItems:'center', gap:16, backdropFilter:'blur(16px)', boxShadow:'0 4px 20px rgba(0,0,0,0.3)' }}>

                {/* Rank */}
                <div style={{ width:32, textAlign:'center', flexShrink:0 }}>
                  {c.badge ? <span style={{ fontSize:22 }}>{c.badge}</span> : <span style={{ fontSize:15, fontWeight:800, color:'rgba(255,255,255,0.5)' }}>#{c.rank}</span>}
                </div>

                {/* City info */}
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                    <span style={{ fontWeight:800, fontSize:15, color:'#ffffff', fontFamily:'Space Grotesk, sans-serif' }}>{c.city}</span>
                    <span style={{ fontSize:12, color:'rgba(255,255,255,0.5)' }}>{c.state}</span>
                    <span style={{ fontSize:13, color:trendColor(c.trend), fontWeight:700 }}>{c.trend}</span>
                  </div>
                  <div style={{ fontSize:12, color:'rgba(255,255,255,0.5)' }}>{c.factories} factories · {c.kgDiverted.toLocaleString()} kg diverted · {c.co2Saved.toLocaleString()} kg CO₂</div>
                </div>

                {/* Circularity Score */}
                <div style={{ textAlign:'center', flexShrink:0 }}>
                  <div style={{ position:'relative', width:56, height:56, margin:'0 auto' }}>
                    <svg width="56" height="56" style={{ transform:'rotate(-90deg)' }}>
                      <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                      <circle cx="28" cy="28" r="22" fill="none"
                        stroke={c.circularityScore>=75?'#4ade80':c.circularityScore>=60?'#fbbf24':'#fb7185'}
                        strokeWidth="5"
                        strokeDasharray={`${(c.circularityScore/100)*138} 138`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div style={{ position:'absolute', top:0, left:0, width:56, height:56, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                      <span style={{ fontSize:13, fontWeight:900, color: c.circularityScore>=75?'#4ade80':c.circularityScore>=60?'#fbbf24':'#fb7185' }}>{c.circularityScore}</span>
                    </div>
                  </div>
                  <div style={{ fontSize:9, color:'rgba(255,255,255,0.5)', marginTop:4 }}>circularity</div>
                </div>
              </div>
            ))}

            {/* City score legend */}
            <div style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:14, padding:'12px 18px', marginTop:8, display:'flex', gap:20, flexWrap:'wrap', backdropFilter:'blur(16px)' }}>
              <span style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>Circularity Score =</span>
              <span style={{ fontSize:11, color:'#4ade80', fontWeight:600 }}>≥75 Excellent</span>
              <span style={{ fontSize:11, color:'#fbbf24', fontWeight:600 }}>60–74 Good</span>
              <span style={{ fontSize:11, color:'#fb7185', fontWeight:600 }}>Below 60 Needs work</span>
            </div>
          </div>
        )}

        {/* Public URL banner */}
        <div style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(251,191,36,0.3)', borderRadius:16, padding:'16px 20px', marginTop:24, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12, backdropFilter:'blur(16px)' }}>
          <div>
            <div style={{ fontSize:11, color:'#fbbf24', fontWeight:800, marginBottom:2, letterSpacing:1 }}>🌐 PUBLIC LEADERBOARD URL</div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.7)', fontFamily:'monospace' }}>wastexchange.vercel.app/leaderboard</div>
          </div>
          <button onClick={copyLink} style={{ background:'linear-gradient(90deg, #e91e8c, #3b82f6)', color:'#ffffff', border:'none', padding:'10px 20px', borderRadius:12, fontWeight:800, cursor:'pointer', fontSize:13, boxShadow:'0 0 20px rgba(233,30,140,0.35)' }}>
            {copied ? '✅ Copied!' : '🔗 Copy & Share'}
          </button>
        </div>
      </div>
    </div>
  )
}
