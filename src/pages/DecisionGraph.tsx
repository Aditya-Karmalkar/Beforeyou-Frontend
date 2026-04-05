import React from "react";
import { motion } from "framer-motion";
import { Share2, Activity, Filter, Globe } from "lucide-react";
import axios from "axios";

const API_BASE = "http://localhost:5001/api";

export default function DecisionGraph() {
  const [stats, setStats] = React.useState<any[]>([]);
  // Use _loading to indicate it's intentionally unused for now if needed, or remove it
  const [_loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/outcomes/stats`);
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch statistics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const nodes = Array.from({ length: 60 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    opacity: Math.random() * 0.5 + 0.1,
    connectionCount: Math.floor(Math.random() * 5)
  }));

  return (
    <div className="relative min-h-[90vh] px-8 pt-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_350px] gap-12">
        
        {/* Graph Canvas */}
        <div className="relative h-[700px] liquid-glass rounded-[3rem] border border-white/5 overflow-hidden group">
            <div className="absolute inset-0 bg-white/[0.01] pointer-events-none" />
            
            {/* HUD / Controls */}
            <div className="absolute inset-0 z-20 pointer-events-none p-10 flex flex-col justify-between">
                <div className="flex justify-between items-start pointer-events-auto">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-black">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> Live Decision Graph
                        </div>
                        <h2 className="text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>India Node: Tier 1</h2>
                    </div>
                    <div className="flex gap-4">
                        <button className="w-12 h-12 rounded-full liquid-glass border border-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                            <Filter className="w-4 h-4" />
                        </button>
                        <button className="w-12 h-12 rounded-full liquid-glass border border-white/10 flex items-center justify-center hover:scale-110 transition-transform">
                            <Globe className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="flex justify-between items-end">
                    <div className="max-w-xs space-y-4 pointer-events-auto">
                        <div className="liquid-glass p-6 rounded-2xl border border-white/10 backdrop-blur-3xl">
                            <h4 className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">Network Insight</h4>
                            <p className="text-sm border-l-2 border-emerald-500/50 pl-4 italic">
                                {stats.length > 0 ? `"${stats[0].category}: ${stats[0].total_count} signals synchronized."` : "Synchronizing with global decision nodes..."}
                            </p>
                        </div>
                    </div>
                    <div className="text-right space-y-1">
                        <div className="text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
                            {stats.find(s => s.category.includes('Signals'))?.total_count || "148,k"}
                        </div>
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Mined Reality Signals</div>
                    </div>
                </div>
            </div>

            {/* Neural Network Visualization (Animated) */}
            <div className="absolute inset-0 z-10 opacity-60">
                <svg className="w-full h-full">
                    {nodes.map((node) => (
                        <React.Fragment key={node.id}>
                            <motion.circle
                                cx={`${node.x}%`}
                                cy={`${node.y}%`}
                                r={node.size}
                                fill="white"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: node.opacity }}
                                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                            />
                            {/* Simulated Network connections */}
                            {nodes.slice(node.id + 1, node.id + node.connectionCount + 1).map((target, idx) => (
                                <motion.line
                                    key={idx}
                                    x1={`${node.x}%`}
                                    y1={`${node.y}%`}
                                    x2={`${target.x}%`}
                                    y2={`${target.y}%`}
                                    stroke="white"
                                    strokeWidth="0.5"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.05 }}
                                    transition={{ duration: 5, repeat: Infinity }}
                                />
                            ))}
                        </React.Fragment>
                    ))}
                </svg>
            </div>
        </div>

        {/* Sidebar Intelligence */}
        <div className="space-y-8">
            <div className="liquid-glass p-8 rounded-[2.5rem] border border-white/5 space-y-8">
                <div className="space-y-2">
                    <h5 className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold italic opacity-60">Real-time Pulse</h5>
                    <h3 className="text-2xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Graph Health</h3>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Activity className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm">Signal Integrity</span>
                        </div>
                        <span className="text-sm font-medium">{stats.find(s => s.reliability)?.reliability || "99.2"}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Share2 className="w-4 h-4 text-blue-400" />
                            <span className="text-sm">Propagation Rate</span>
                        </div>
                        <span className="text-sm font-medium">824 nodes/s</span>
                    </div>
                    
                    <div className="pt-6 border-t border-white/5">
                        <h4 className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold mb-4 italic">Trending Clusters</h4>
                        <div className="flex flex-wrap gap-2">
                            {["Startup Divergence", "Hybrid Transition", "Gate vs GRE", "MBA Regret"].map(tag => (
                                <span key={tag} className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-colors">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="group liquid-glass p-8 rounded-[2.5rem] border border-white/5 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-40 transition-opacity">
                    <div className="w-20 h-20 rounded-full border-2 border-white" />
                </div>
                <h4 className="text-xl mb-4 font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Contribute to the Graph</h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic font-light">
                    Your outcome adds a critical weighting to these nodes. Help others see the future you've already lived.
                </p>
                <button 
                  onClick={() => window.location.href = "/capture"}
                  className="w-full py-4 rounded-full bg-white text-background text-xs uppercase tracking-widest font-black hover:scale-[1.02] transition-transform"
                >
                    Add Your Outcome
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}
