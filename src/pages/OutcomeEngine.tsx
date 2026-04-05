import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, BarChart, FileText, ArrowRight, Search, Loader2 } from "lucide-react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api/mining";

const defaultChartData = [
  { name: '2020', success: 85, regret: 15 },
  { name: '2021', success: 82, regret: 18 },
  { name: '2022', success: 75, regret: 25 },
  { name: '2023', success: 68, regret: 32 },
  { name: '2024', success: 60, regret: 40 },
  { name: '2025', success: 52, regret: 48 },
  { name: '2026', success: 45, regret: 55 },
];

export default function OutcomeEngine() {
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<any>(null);
  const [chartData, setChartData] = React.useState(defaultChartData);

  const handleAnalyze = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const { data } = await axios.get(`${API_BASE}/mining/mine`, { params: { query } });
      setResult(data);
      
      if (data.reality_drift) {
        setChartData(data.reality_drift.map((d: any) => ({
          name: d.year,
          success: d.status === 'Stable' ? 80 : d.status === 'Safe' ? 90 : 40,
          regret: d.status === 'Saturated' ? 60 : 20,
          insight: d.insight
        })));
      }
    } catch (err) {
      console.error("Analysis failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-20 relative z-10">
      
      {/* Search Bar - Cinematic Entrance */}
      <div className="flex flex-col items-center gap-8 mb-10 w-full animate-fade-rise">
          <div className="text-[10px] uppercase tracking-[0.6em] font-black text-emerald-400">Outcome Engine Terminal v3.1</div>
          <div className="relative w-full max-w-3xl group">
              <div className="absolute inset-0 bg-emerald-500/5 blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
              <div className="liquid-glass relative flex items-center gap-4 rounded-3xl px-8 py-5 border border-white/10">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <input 
                      type="text" 
                      placeholder="Input decision to mine temporal drift (e.g., 'Moving to Bangalore 2026')" 
                      className="bg-transparent border-none outline-none text-foreground text-base w-full placeholder:text-muted-foreground/40 font-light"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                  />
                  <button 
                      onClick={handleAnalyze}
                      disabled={loading}
                      className="liquid-glass px-6 py-2 rounded-xl border border-white/20 text-[10px] uppercase tracking-widest font-black hover:bg-white/10 transition-all flex items-center gap-3"
                  >
                      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Mine Outcome"}
                  </button>
              </div>
          </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-b border-white/5 pb-10">
        <div className="space-y-4">
          <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-black opacity-50 italic">Expectation Engine • Analysis</div>
          <h1 className="text-6xl font-normal leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
            The <em className="text-muted-foreground not-italic">Outcome Anatomy.</em>
          </h1>
        </div>
        <div className="flex gap-4">
           <div className="liquid-glass px-6 py-3 rounded-xl border border-white/10 text-center">
              <div className="text-2xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{result?.interpretation?.truth_density || "8.4"}/10</div>
              <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Truth Integrity</div>
           </div>
           <div className="liquid-glass px-6 py-3 rounded-xl border border-white/10 text-center">
              <div className="text-2xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>{result?.interpretation?.reality_gap_percent ? `${Math.abs(result.interpretation.reality_gap_percent)}%` : "14k+"}</div>
              <div className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">{result ? "Reality Gap Detected" : "Peer Reference Nodes"}</div>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-12">
        
        {/* Main Chart Card */}
        <div className="liquid-glass p-10 rounded-[3rem] border border-white/5 space-y-8">
            <div className="flex justify-between items-center">
                <div className="space-y-1">
                    <h3 className="text-2xl font-light">Success vs Regret Probability</h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">10-Year Horizon Analysis</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Success</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400" />
                        <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Regret</span>
                    </div>
                </div>
            </div>

            <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorRegret" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                            dataKey="name" 
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)", fontWeight: "bold" }}
                            dy={10}
                        />
                        <YAxis hide />
                        <Tooltip 
                            contentStyle={{ 
                                backgroundColor: "rgba(0,0,0,0.8)", 
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "12px",
                                backdropFilter: "blur(10px)",
                                fontSize: "12px"
                            }} 
                        />
                        <Area 
                            type="monotone" 
                            dataKey="success" 
                            stroke="#10b981" 
                            fillOpacity={1} 
                            fill="url(#colorSuccess)" 
                            strokeWidth={2}
                        />
                        <Area 
                            type="monotone" 
                            dataKey="regret" 
                            stroke="#ef4444" 
                            fillOpacity={1} 
                            fill="url(#colorRegret)" 
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Breakdown Sidebar */}
        <div className="space-y-6">
            <div className="liquid-glass p-8 rounded-[2.5rem] border border-white/5 space-y-6">
                <div className="space-y-4">
                    <h5 className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold opacity-60">Synthesis Analysis</h5>
                    {result ? (
                        <>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                <TrendingUp className="w-5 h-5 text-emerald-400" />
                                <div>
                                    <div className="text-sm font-medium">Temporal Drift</div>
                                    <div className="text-[10px] text-muted-foreground font-bold italic">{result.reality_drift?.[0]?.insight || "Analyzing..."}</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                                <BarChart className="w-5 h-5 text-red-500" />
                                <div>
                                    <div className="text-sm font-medium">Core Reality</div>
                                    <div className="text-[10px] text-muted-foreground font-bold italic line-clamp-2">{result.interpretation?.core_truth}</div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="animate-pulse space-y-4">
                            <div className="h-12 bg-white/5 rounded-xl w-full" />
                            <div className="h-12 bg-white/5 rounded-xl w-full" />
                        </div>
                    )}
                </div>

                <div className="pt-6 border-t border-white/5 space-y-4">
                    <h5 className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold opacity-60">Full Report</h5>
                    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                         <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-muted-foreground" />
                            <span className="text-xs font-bold uppercase tracking-widest">Download Anatomy</span>
                         </div>
                         <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
            
            <div className="liquid-glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                 <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                 <h4 className="text-lg font-light mb-2">Simulate your reality.</h4>
                 <p className="text-[10px] text-muted-foreground leading-relaxed uppercase tracking-widest font-black opacity-30 italic">BeforeYou Engine v2.1 Alpha</p>
            </div>
        </div>

      </div>
    </div>
  );
}
