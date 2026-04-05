import React from "react";
import { Layers, Clock, Zap, Settings2, Sparkles, Search, Loader2, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { RealityDecoder } from "@/components/RealityDecoder";
import { useReality } from "@/contexts/RealityContext";
import { generateRealityPDF } from "@/utils/pdfGenerator";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api/mining";

export default function Studio() {
  const { 
    studioPaths, setStudioPaths,
    studioResults, setStudioResults
  } = useReality();
  const [loading, setLoading] = React.useState(false);

  const { a: pathA, b: pathB } = studioPaths;
  const setPathA = (val: string) => setStudioPaths({ ...studioPaths, a: val });
  const setPathB = (val: string) => setStudioPaths({ ...studioPaths, b: val });
  const results = studioResults;
  
  const handleSynthesize = async () => {
    if (!pathA) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/mine`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: pathA })
      });
      const dataA = await response.json();
      
      let dataB = null;
      if (pathB) {
        const responseB = await fetch(`${API_BASE}/mine`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: pathB })
        });
        dataB = await responseB.json();
      }
      
      setStudioResults({ a: dataA, b: dataB });
    } catch (err) {
      console.error("Synthesis failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const scripts = [
    { name: pathA || "Path Alpha", status: results.a ? "Synced" : "Idle", risk: (results.a?.interpretation?.reality_gap_percent || 0) < -30 ? "High" : "Low" },
    { name: pathB || "Path Beta", status: results.b ? "Synced" : "Idle", risk: (results.b?.interpretation?.reality_gap_percent || 0) < -30 ? "High" : "N/A" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-10 py-12 relative z-10">
      
      {/* Studio Control Header */}
      <div className="flex flex-col md:flex-row gap-6 mb-16 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5">
          <div className="flex-1 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-black opacity-50">Path Alpha (Primary)</label>
              <div className="liquid-glass flex items-center gap-4 px-6 py-4 rounded-2xl border border-white/10 group focus-within:border-emerald-500/30 transition-all">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input 
                      type="text" 
                      placeholder="e.g. Join early-stage AI startup" 
                      className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-muted-foreground/30"
                      value={pathA}
                      onChange={(e) => setPathA(e.target.value)}
                  />
              </div>
          </div>
          <div className="flex-1 space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-black opacity-50">Path Beta (Compensatory)</label>
              <div className="liquid-glass flex items-center gap-4 px-6 py-4 rounded-2xl border border-white/10 group focus-within:border-blue-500/30 transition-all">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input 
                      type="text" 
                      placeholder="e.g. Stay at FAANG for stability" 
                      className="bg-transparent border-none outline-none text-white text-sm w-full placeholder:text-muted-foreground/30"
                      value={pathB}
                      onChange={(e) => setPathB(e.target.value)}
                  />
              </div>
          </div>
          <button 
              onClick={handleSynthesize}
              disabled={loading}
              className="md:mt-6 px-10 py-4 rounded-2xl bg-white text-background text-xs uppercase tracking-widest font-black hover:scale-[1.05] transition-transform flex items-center gap-3 disabled:opacity-50"
          >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Zap className="w-4 h-4 fill-background" /> Begin Your Reality Mining Pulse</>}
          </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Timeline Simulation Area */}
        <div className="flex-1 space-y-8">
            <div className="space-y-2">
                <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-black opacity-40 italic">BeforeYou Studio • v0.2.1</div>
                <h1 className="text-6xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                    Reality <em className="text-muted-foreground not-italic">Synthesis.</em>
                </h1>
            </div>

            <div className="liquid-glass rounded-[3rem] p-1 border border-white/5 overflow-hidden group ring-shadow">
                <div className="h-[500px] bg-white/[0.02] rounded-[2.8rem] relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                    
                    {/* Visual simulator placeholder */}
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
                    <div className="text-center space-y-6 relative z-10 w-full max-w-xl mx-auto px-10">
                        {loading ? (
                            <div className="space-y-6 animate-pulse">
                                <div className="w-20 h-20 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin mx-auto" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-light">Mining Signals...</h3>
                                    <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">Connecting to truth nodes</p>
                                </div>
                            </div>
                        ) : results.a ? (
                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-4 text-left p-8 rounded-[2rem] bg-emerald-500/[0.03] border border-emerald-500/20 ring-shadow relative overflow-hidden group/result">
                                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] group-hover/result:opacity-[0.06] transition-opacity" />
                                    <div className="flex justify-between items-start relative z-10">
                                        <div>
                                            <div className="text-[10px] uppercase font-black text-emerald-400 mb-1">Alpha Outcome</div>
                                            <h4 className="text-2xl font-normal leading-none" style={{ fontFamily: "'Instrument Serif', serif" }}>
                                                {results.a.interpretation?.truth_density}% Density
                                            </h4>
                                        </div>
                                        <button 
                                            onClick={() => generateRealityPDF(results.a)}
                                            className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-background transition-all group"
                                            title="Download Reality Report"
                                        >
                                            <Download className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div className="text-xs text-foreground/70 leading-relaxed italic line-clamp-3 relative z-10 font-light">
                                        <RealityDecoder text={results.a.interpretation?.core_truth} glossary={results.a.glossary} />
                                    </div>
                                    <div className="pt-4 border-t border-white/5 flex justify-between items-center relative z-10">
                                        <span className="text-[8px] uppercase tracking-widest font-black opacity-30">Integrity Check</span>
                                        <div className="flex gap-1">
                                            <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                            <div className="w-1 h-1 rounded-full bg-emerald-500/20" />
                                            <div className="w-1 h-1 rounded-full bg-emerald-500/20" />
                                        </div>
                                    </div>
                                </div>
                                {results.b && (
                                    <div className="space-y-4 text-left p-8 rounded-[2rem] bg-blue-500/[0.03] border border-blue-500/20 ring-shadow relative overflow-hidden group/result">
                                        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] group-hover/result:opacity-[0.06] transition-opacity" />
                                        <div className="flex justify-between items-start relative z-10">
                                            <div>
                                                <div className="text-[10px] uppercase font-black text-blue-400 mb-1">Beta Outcome</div>
                                                <h4 className="text-2xl font-normal leading-none" style={{ fontFamily: "'Instrument Serif', serif" }}>
                                                    {results.b.interpretation?.truth_density}% Density
                                                </h4>
                                            </div>
                                            <button 
                                                onClick={() => generateRealityPDF(results.b)}
                                                className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-background transition-all"
                                                title="Download Reality Report"
                                            >
                                                <Download className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="text-xs text-foreground/70 leading-relaxed italic line-clamp-3 relative z-10 font-light">
                                            <RealityDecoder text={results.b.interpretation?.core_truth} glossary={results.b.glossary} />
                                        </div>
                                        <div className="pt-4 border-t border-white/5 flex justify-between items-center relative z-10">
                                            <span className="text-[8px] uppercase tracking-widest font-black opacity-30">Integrity Check</span>
                                            <div className="flex gap-1">
                                                <div className="w-1 h-1 rounded-full bg-blue-500" />
                                                <div className="w-1 h-1 rounded-full bg-blue-500/20" />
                                                <div className="w-1 h-1 rounded-full bg-blue-500/20" />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="w-24 h-24 rounded-full liquid-glass border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer mx-auto">
                                    <Zap className="w-8 h-8 fill-white" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-light">Studio Standby</h3>
                                    <p className="text-muted-foreground text-xs uppercase tracking-widest font-bold">Initialize Path Input Above</p>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Timeline UI */}
                    <div className="absolute bottom-10 inset-x-10 h-[1px] bg-white/10">
                        <div className="h-full w-1/3 bg-white/40 relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-4 border-background" />
                        </div>
                        <div className="flex justify-between mt-4 text-[9px] uppercase tracking-widest font-black text-muted-foreground opacity-30">
                            <span>Year 0</span>
                            <span>Year 3</span>
                            <span>Year 5</span>
                            <span>Year 10</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { label: "Truth Density", val: results.a ? `${results.a.interpretation?.truth_density}%` : "0.0%", icon: Sparkles },
                    { label: "Reality Gap", val: results.a ? `${results.a.interpretation?.reality_gap_percent}%` : "0.0%", icon: Layers },
                    { label: "Temporal Drift", val: results.a ? "Dynamic" : "Idle", icon: Zap }
                ].map((stat, i) => (
                    <div key={i} className="liquid-glass p-8 rounded-[2rem] border border-white/5 space-y-4 ring-shadow relative overflow-hidden group">
                         <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none group-hover:opacity-[0.05] transition-opacity" />
                         <stat.icon className="w-5 h-5 text-muted-foreground relative z-10" />
                         <div className="text-4xl font-black tracking-tighter relative z-10 tabular-nums">{stat.val}</div>
                         <div className="text-[10px] uppercase tracking-[0.3em] font-black text-muted-foreground opacity-40 relative z-10">{stat.label}</div>
                    </div>
                ))}
            </div>

        </div>

        {/* Studio Sidebar Controls */}
        <div className="lg:w-[400px] space-y-8">
            <div className="liquid-glass p-8 rounded-[2.5rem] border border-white/5 space-y-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                <div className="flex justify-between items-center relative z-10">
                    <h4 className="text-[11px] uppercase tracking-widest text-muted-foreground font-black opacity-60">Active Scripts</h4>
                    <Settings2 className="w-4 h-4 opacity-40 hover:opacity-100 cursor-pointer" />
                </div>

                <div className="space-y-4 relative z-10">
                    {scripts.map((script, i) => (
                        <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start mb-2">
                                <h5 className="text-sm font-medium">{script.name}</h5>
                                <span className={cn(
                                    "text-[9px] uppercase tracking-[0.2em] font-black px-2 py-0.5 rounded border border-white/10",
                                    script.status === "Simulating" ? "text-blue-400 border-blue-400/30" : (script.status === "Synced" ? "text-emerald-400 border-emerald-400/30" : "text-muted-foreground")
                                )}>
                                    {script.status}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold">
                                <Clock className="w-3 h-3" /> 
                                <span>Updated 2m ago</span>
                                <span className="mx-1">•</span>
                                <span className={cn(
                                    script.risk === "High" ? "text-red-400" : (script.risk === "Low" ? "text-emerald-400" : "text-muted-foreground")
                                )}>
                                    Risk: {script.risk}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <button className="w-full py-4 rounded-2xl border border-white/10 text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white/5 relative z-10">
                    New Simulation Script
                </button>
            </div>

            <div className="liquid-glass p-8 rounded-[2.5rem] border border-white/5 space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                <h4 className="text-[11px] uppercase tracking-widest text-muted-foreground font-black opacity-60 relative z-10">Engine Logs</h4>
                <div className="space-y-3 font-mono text-[10px] text-muted-foreground/40 leading-relaxed italic relative z-10">
                    <p className="border-l border-white/10 pl-3">Syncing reality_nodes from Mistral-Large-Latest...</p>
                    {results.a && <p className="border-l border-emerald-500/20 pl-3 text-emerald-400/60">Alpha Signal: {results.a.interpretation?.core_truth?.substring(0, 50)}...</p>}
                    {results.b && <p className="border-l border-blue-500/20 pl-3 text-blue-400/60">Beta Signal: {results.b.interpretation?.core_truth?.substring(0, 50)}...</p>}
                    {loading && <p className="border-l border-white/10 pl-3 animate-pulse">Running dual-path synthesis...</p>}
                </div>
            </div>
        </div>

      </div>
    </div>
  );
}
