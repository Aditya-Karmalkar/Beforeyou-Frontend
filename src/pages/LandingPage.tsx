import { useState, useEffect } from 'react';
import { Search, ArrowUpRight, Download, Users, BarChart3, Undo2, MessageSquareQuote } from 'lucide-react';
import { cn } from '../lib/utils';
import { generateRealityPDF } from '../utils/pdfGenerator';
import { RealityDecoder } from '../components/RealityDecoder';
import { useReality } from '../contexts/RealityContext';

const demoStats = [
    { category: 'Reality Mining Events', total_count: '241.8k+', reliability: 99.4 },
    { category: 'Drift Synchronized', total_count: '82.1k+', reliability: 98.2 },
    { category: 'Truth Extraction', total_count: '1.2M+', reliability: 99.1 },
    { category: 'Systemic Traps Avoided', total_count: '14.5k+', reliability: 96.5 },
];

export default function LandingPage() {
    const { query, setQuery, miningResult, setMiningResult, chatMessages, setChatMessages } = useReality();
    const [simulating, setSimulating] = useState(false);
    const [miningStatus, setMiningStatus] = useState("");
    const [chatInput, setChatInput] = useState("");
    const [sendLoading, setSendLoading] = useState(false);
    const [stats, setStats] = useState<any[]>([]);

    const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5001/api/mining";

    useEffect(() => {
        // Simulate loading stats
        const timer = setTimeout(() => setStats(demoStats), 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleSimulate = async () => {
        if (!query) return;
        setSimulating(true);
        setMiningStatus("Initializing Reality Core...");

        try {
            setMiningStatus("Mining Truth Signals (Reddit, LinkedIn, Glassdoor)...");
            const response = await fetch(`${API_BASE}/mine`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });

            setMiningStatus("Synthesizing Reality Fragments...");
            const data = await response.json();
            setMiningResult(data);

            // Clear old chat when new result comes
            setChatMessages([{
                role: 'assistant',
                content: `Reality Mining Pulse Complete. I have extracted the core truth and identified systemic traps regarding "${query}". How can I help you decode these signals further?`
            }]);
        } catch (error) {
            console.error("Mining failed", error);
        } finally {
            setSimulating(false);
            setMiningStatus("");
        }
    };

    const handleSendMessage = async () => {
        if (!chatInput || !miningResult) return;

        const userMsg = { role: 'user' as const, content: chatInput };
        setChatMessages(prev => [...prev, userMsg]);
        setChatInput("");
        setSendLoading(true);

        try {
            const response = await fetch(`${API_BASE}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: chatInput,
                    context: miningResult,
                    history: chatMessages
                })
            });
            const data = await response.json();
            setChatMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        } catch (error) {
            console.error("Chat failed", error);
        } finally {
            setSendLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-transparent text-foreground selection:bg-emerald-500/30">


            {/* Hero Section */}
            <header className="relative z-10 pt-48 pb-32 px-8 max-w-7xl mx-auto text-center">
                <div className="space-y-6 max-w-4xl mx-auto">
                    <h1 className="animate-fade-rise text-6xl md:text-7xl font-black leading-[0.95] tracking-tighter uppercase px-4 max-w-4xl mx-auto">
                        Mining the <em className="text-muted-foreground/60 not-italic italic">Truth</em> <br />
                        Before <span className="text-muted-foreground/60">You Act.</span>
                    </h1>

                    <p className="animate-fade-rise-delay text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
                        An unflinching reality-mining engine. We don't just simulate; we audit the fabric of your next big decision using high-fidelity social signals and market truth.
                    </p>
                </div>

                <div className="animate-fade-rise-delay-2 mt-14 flex flex-col items-center justify-center w-full">
                    <div className="relative w-full max-w-lg group">
                        <div className="absolute inset-0 rounded-full bg-white/5 blur-xl group-hover:bg-white/10 transition-colors" />
                        <div className="liquid-glass relative flex items-center gap-4 rounded-full px-6 py-4 border border-white/5">
                            <Search className="w-5 h-5 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Should I join PES University or focus on GATE?"
                                className="bg-transparent border-none outline-none text-foreground text-base w-full placeholder:text-muted-foreground/60"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSimulate()}
                            />
                            <button
                                onClick={handleSimulate}
                                disabled={simulating}
                                className={cn(
                                    "hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-background hover:scale-110 transition-all",
                                    simulating && "animate-pulse opacity-50"
                                )}
                            >
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                        {simulating && (
                            <div className="mt-4 text-[10px] uppercase tracking-[0.3em] font-black text-emerald-400 animate-pulse">
                                {miningStatus}
                            </div>
                        )}
                    </div>

                    {/* Results Display */}
                    {miningResult && (
                        <div className="mt-32 w-full space-y-24 animate-fade-rise">

                            {/* High Intensity Shock Alert */}
                            {miningResult.reality_shock_alert && miningResult.reality_shock_alert.length > 3 && (
                                <div className="relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-red-500/[0.02] animate-pulse" />
                                    <div className="border border-red-500/10 bg-black/40 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 relative z-10 transition-all hover:bg-black/60 shadow-2xl backdrop-blur-sm">
                                        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1 min-w-[200px]">
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse" />
                                                <div className="text-[9px] uppercase tracking-[0.4em] font-black text-red-500/80">Signal Interference</div>
                                            </div>
                                            <div className="text-4xl font-black text-red-500 tracking-tighter uppercase italic leading-none">TRAP</div>
                                            <div className="text-[10px] font-mono text-red-500/40 mt-1">LATENCY: 12ms / FIDELITY: 94%</div>
                                        </div>
                                        <div className="h-16 w-px bg-red-500/10 hidden md:block" />
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="text-2xl md:text-3xl font-normal italic leading-snug text-red-50/90 tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                                                "{miningResult.reality_shock_alert}"
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Core Truth & Reality Gap Banner */}
                            <div className="liquid-glass p-8 rounded-3xl border border-white/5 bg-white/[0.01] relative overflow-hidden flex flex-col md:flex-row gap-10 items-center ring-shadow">
                                <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
                                <div className="flex-1 space-y-6 relative z-10">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1 h-1 rounded-full bg-emerald-500" />
                                            <div className="text-[9px] uppercase tracking-[0.4em] font-black text-emerald-400">Core Truth Extraction</div>
                                        </div>
                                        <div className="h-[1px] flex-1 bg-white/5" />
                                        <div className="flex flex-col items-end gap-2">
                                            <div className="flex items-center gap-2">
                                                <div className="text-[8px] uppercase tracking-widest font-bold opacity-30">Vetted Fidelity</div>
                                                <div className="text-[10px] font-mono font-bold text-blue-400">{miningResult.interpretation.truth_density}%</div>
                                            </div>
                                            <button
                                                onClick={() => generateRealityPDF(miningResult)}
                                                className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[8px] uppercase tracking-widest font-black hover:bg-white hover:text-background transition-all"
                                            >
                                                <Download className="w-2 h-2" /> Reality Archive .PDF
                                            </button>
                                        </div>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-normal italic leading-relaxed text-muted-foreground" style={{ fontFamily: "'Instrument Serif', serif" }}>
                                        "<RealityDecoder text={miningResult.interpretation.core_truth} glossary={miningResult.glossary} />"
                                    </h2>
                                    {miningResult.interpretation.bias_detected && (
                                        <div className="flex gap-3 items-start p-4 rounded-xl bg-amber-500/[0.02] border border-amber-500/10">
                                            <div className="w-1 h-1 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                                            <div className="space-y-1">
                                                <div className="text-[8px] uppercase tracking-widest font-black text-amber-500/60">Cognitive Bias Warning</div>
                                                <div className="text-[11px] text-amber-200/40 leading-relaxed font-light">{miningResult.interpretation.bias_detected}</div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 rounded-2xl border border-white/5 bg-black/40 flex flex-col items-center gap-1 relative group cursor-help min-w-[160px] z-10 transition-all hover:border-white/10">
                                    <div className="text-[8px] uppercase tracking-[0.3em] font-black opacity-20 mb-2">Protocol: Variance</div>
                                    <div className={cn(
                                        "text-6xl font-black tracking-tighter relative z-10 tabular-nums leading-none",
                                        (miningResult.interpretation.reality_gap_percent || 0) < 0 ? "text-red-500" : "text-emerald-500"
                                    )}>
                                        {miningResult.interpretation.reality_gap_percent}%
                                    </div>
                                    <div className="text-[9px] uppercase tracking-[0.4em] font-black opacity-30 mt-2">Reality Gap</div>
                                </div>
                            </div>

                            {/* Reality Drift Timeline */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-[1px] flex-1 bg-white/5" />
                                    <div className="text-[9px] uppercase tracking-[0.5em] font-black opacity-20">Temporal Variance Projection</div>
                                    <div className="h-[1px] flex-1 bg-white/5" />
                                </div>
                                <div className="flex flex-col md:flex-row gap-4">
                                    {(miningResult.reality_drift || []).map((drift: any, dIdx: number) => (
                                        <div key={dIdx} className="flex-1 liquid-glass p-6 rounded-2xl border border-white/5 space-y-3 relative overflow-hidden group hover:border-white/10 transition-colors">
                                            <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-[8px] uppercase tracking-tighter">TRCE_{Math.random().toString(16).slice(2, 6).toUpperCase()}</div>
                                            <div className="flex justify-between items-center relative z-10">
                                                <div className="text-2xl font-mono text-muted-foreground group-hover:text-white transition-colors">{drift.year}</div>
                                                <div className={cn(
                                                    "px-2 py-0.5 rounded-sm text-[7px] font-black tracking-tighter uppercase border",
                                                    drift.status === 'Saturated' ? "border-red-500/20 text-red-500/60" : "border-emerald-500/20 text-emerald-500/60"
                                                )}>
                                                    {drift.status}
                                                </div>
                                            </div>
                                            <div className="text-[11px] text-muted-foreground/60 group-hover:text-muted-foreground transition-colors leading-relaxed italic font-light relative z-10">
                                                <RealityDecoder text={drift.insight} glossary={miningResult.glossary} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Decision Ripple Effect Map */}
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-[1px] flex-1 bg-white/5" />
                                    <div className="text-[9px] uppercase tracking-[0.5em] font-black opacity-20">Propagation Analysis</div>
                                    <div className="h-[1px] flex-1 bg-white/5" />
                                </div>
                                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    {(miningResult.ripple_effects || []).map((ripple: any, rIdx: number) => (
                                        <div key={rIdx} className="liquid-glass p-5 rounded-2xl border border-white/5 space-y-4 hover:border-white/10 transition-all group relative overflow-hidden">
                                            <div className="flex justify-between items-start relative z-10">
                                                <div className="flex flex-col">
                                                    <div className="text-[8px] font-black uppercase tracking-widest opacity-30 mb-1">{ripple.domain}</div>
                                                    <div className="text-[7px] uppercase tracking-widest font-black text-white/10 group-hover:text-white/20 transition-colors">
                                                        {ripple.domain.includes('Social') || ripple.domain.includes('Cognitive') ? 'Cognitive Network' : 'Material Capital'}
                                                    </div>
                                                </div>
                                                <div className={cn(
                                                    "w-1.5 h-1.5 rounded-full mt-1",
                                                    (ripple.impact?.toLowerCase() || '').includes('positive') ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" :
                                                        (ripple.impact?.toLowerCase() || '').includes('negative') ? "bg-red-500 shadow-[0_0_8px_#ef4444]" :
                                                            "bg-white/10"
                                                )} />
                                            </div>
                                            <div className="text-[11px] leading-relaxed text-foreground/50 italic font-light relative z-10">
                                                <RealityDecoder text={ripple.description} glossary={miningResult.glossary} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hidden Truths & Regret Heatmap Grid */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="liquid-glass p-8 rounded-3xl border border-white/5 space-y-6 relative overflow-hidden">
                                    <div className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/40" />
                                        <div className="text-[9px] uppercase tracking-[0.3em] font-black text-red-500/60">Truth Audit: Latent Risks</div>
                                    </div>
                                    <div className="space-y-3 relative z-10">
                                        {miningResult.interpretation.hidden_truths?.map((truth: string, i: number) => (
                                            <div key={i} className="flex gap-4 group/truth items-center">
                                                <div className="flex-1 flex justify-between items-center bg-white/[0.01] p-4 rounded-xl border border-white/5 group-hover/truth:bg-white/[0.03] transition-all">
                                                    <p className="text-[12px] italic text-muted-foreground leading-relaxed font-light flex-1">
                                                        <RealityDecoder text={truth} glossary={miningResult.glossary} />
                                                    </p>
                                                    <div className={cn(
                                                        "ml-4 px-2 py-0.5 rounded-sm text-[7px] font-black uppercase tracking-[0.2em] border",
                                                        i % 2 === 0 ? "bg-red-500/5 text-red-500/50 border-red-500/10" : "bg-amber-500/5 text-amber-500/50 border-amber-500/10"
                                                    )}>
                                                        {i % 2 === 0 ? "Obsolete" : "Overvalued"}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="liquid-glass p-8 rounded-3xl border border-white/5 space-y-6 relative overflow-hidden">
                                    <div className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40" />
                                        <div className="text-[9px] uppercase tracking-[0.3em] font-black text-blue-500/60">Satisfaction Decay Projector</div>
                                    </div>
                                    <div className="space-y-4 relative z-10">
                                        {Object.entries(miningResult.interpretation.regret_timeline || {}).map(([time, desc]: [string, any]) => (
                                            <div key={time} className="relative pl-6 border-l border-white/5 space-y-1">
                                                <div className="absolute left-[-3.5px] top-1.5 w-1.5 h-1.5 rounded-full bg-blue-500/30" />
                                                <div className="text-[8px] uppercase tracking-widest font-bold opacity-20">{time} Window</div>
                                                <div className="text-[11px] text-muted-foreground font-light leading-relaxed">
                                                    {typeof desc === 'object' ? (desc.description || desc.text || JSON.stringify(desc)) : desc}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Scenarios Grid */}
                            <div className="grid lg:grid-cols-3 gap-6">
                                {miningResult.simulations.map((sim: any, i: number) => (
                                    <div key={i} className={cn(
                                        "liquid-glass p-8 rounded-3xl border flex flex-col group transition-all relative overflow-hidden",
                                        sim.verdict === 'STAGNATION' ? "border-white/5 grayscale opacity-40" : "border-white/5 hover:border-white/10"
                                    )}>
                                        <div className="flex justify-between items-start mb-10 relative z-10">
                                            <div className="flex flex-col gap-1">
                                                <div className="text-[8px] uppercase tracking-[0.3em] font-black opacity-30">{sim.path_name}</div>
                                                <div className="text-[7px] font-mono opacity-10 uppercase">Simulation ID: {Math.random().toString(36).substring(7)}</div>
                                            </div>
                                            <div className={cn(
                                                "px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase border flex items-center gap-2",
                                                sim.verdict === 'TRAP' ? "bg-red-500/5 text-red-500 border-red-500/10" :
                                                    sim.verdict === 'SUCCESS' || sim.verdict === 'WIN' ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/10" :
                                                        "bg-white/5 text-white/50 border-white/10"
                                            )}>
                                                <div className={cn(
                                                    "w-1 h-1 rounded-full",
                                                    sim.verdict === 'TRAP' ? "bg-red-500 animate-pulse" :
                                                        sim.verdict === 'SUCCESS' || sim.verdict === 'WIN' ? "bg-emerald-500" : "bg-white/20"
                                                )} />
                                                {sim.verdict}
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-8 relative z-10">
                                            <p className="text-[14px] text-muted-foreground leading-relaxed font-light italic">
                                                "{sim.description}"
                                            </p>

                                            {/* Outcome Metrics Scorecard */}
                                            {sim.outcome_metrics && (
                                                <div className="grid grid-cols-2 gap-4 py-6 border-y border-white/5">
                                                    <div className="space-y-1">
                                                        <div className="text-[7px] uppercase tracking-widest opacity-20">Market Projection</div>
                                                        <div className="text-xs font-mono opacity-30 line-through decoration-white/20">{sim.outcome_metrics.expected}</div>
                                                    </div>
                                                    <div className="space-y-1">
                                                        <div className="text-[7px] uppercase tracking-widest opacity-40 text-red-400/60">Mined Reality</div>
                                                        <div className="text-xs font-mono font-bold text-red-400 opacity-80">{sim.outcome_metrics.actual}</div>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center text-[7px] uppercase tracking-widest font-black opacity-20">
                                                    <span>Resilience Index</span>
                                                    <span className="font-mono">{sim.survival_score}%</span>
                                                </div>
                                                <div className="h-[1px] w-full bg-white/5 overflow-hidden">
                                                    <div
                                                        className={cn(
                                                            "h-full transition-all duration-[2000ms]",
                                                            sim.survival_score > 70 ? "bg-emerald-500/40" :
                                                                sim.survival_score > 40 ? "bg-amber-500/40" : "bg-red-500/40"
                                                        )}
                                                        style={{ width: `${sim.survival_score}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-8 p-5 rounded-2xl bg-white/[0.01] text-[10px] leading-relaxed border border-white/5 font-light italic text-muted-foreground relative z-10">
                                            <div className="flex items-center gap-2 mb-2 opacity-20">
                                                <div className="w-1 h-1 rounded-full bg-white" />
                                                <div className="text-[7px] uppercase tracking-[0.4em] font-black not-italic">Reality Pulse</div>
                                            </div>
                                            <RealityDecoder text={sim.reality_check} glossary={miningResult.glossary} />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Master Recommendation */}
                            <div className="liquid-glass p-8 rounded-3xl border border-white/10 bg-emerald-500/[0.02] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 z-10 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <div className="flex items-center gap-2">
                                        <div className="text-[8px] font-black uppercase tracking-widest text-emerald-400">Execution Priority</div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                                    </div>
                                </div>
                                <div className="max-w-3xl relative z-10">
                                    <div className="text-[9px] uppercase tracking-[0.4em] font-black text-emerald-400/60 mb-6 flex items-center gap-3">
                                        <span className="h-px w-8 bg-emerald-500/20" />
                                        Mined Recommendation Protocol
                                    </div>
                                    <p className="text-2xl md:text-3xl leading-snug text-muted-foreground group-hover:text-foreground transition-colors" style={{ fontFamily: "'Instrument Serif', serif" }}>
                                        {miningResult.recommended_action}
                                    </p>
                                </div>
                            </div>

                            {/* Verified Sources */}
                            <div className="pt-8 border-t border-white/5">
                                <div className="text-[10px] uppercase tracking-widest opacity-30 mb-4">Verified Truth Sources</div>
                                <div className="flex flex-wrap gap-x-6 gap-y-2">
                                    {miningResult.sources?.map((source: any, i: number) => {
                                        const url = typeof source === 'string' ? source : (source.url || source.link || '');
                                        const label = typeof source === 'string' ? source : (source.description || source.type || source.title || url);
                                        if (!url) return null;
                                        return (
                                            <a key={i} href={url} target="_blank" rel="noreferrer" className="text-[10px] text-emerald-400 underline underline-offset-4 decoration-emerald-400/20 hover:decoration-emerald-400 transition-all truncate max-w-xs">
                                                {label}
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Decision Studio: Chat Interface */}
                            <div className="w-full space-y-4 text-left">
                                <div className="text-[10px] uppercase tracking-[0.4em] font-black text-muted-foreground opacity-50 mb-4 px-4">Decision Studio (Chat)</div>
                                <div className="liquid-glass rounded-[2rem] border border-white/5 overflow-hidden flex flex-col h-[500px]">
                                    <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                                        {chatMessages.map((msg, i) => (
                                            <div key={i} className={cn(
                                                "flex flex-col max-w-[85%]",
                                                msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                                            )}>
                                                <div className={cn(
                                                    "p-5 rounded-[1.5rem] text-sm leading-relaxed prose prose-invert overflow-hidden",
                                                    msg.role === 'user' ? "bg-white text-background" : "bg-white/5 border border-white/5 text-foreground"
                                                )}>
                                                    {msg.role === 'assistant' ? (
                                                        <RealityDecoder text={msg.content} glossary={miningResult.glossary} />
                                                    ) : (
                                                        msg.content
                                                    )}
                                                </div>
                                                <span className="text-[8px] uppercase tracking-widest mt-2 opacity-30 px-2">
                                                    {msg.role === 'user' ? 'Me' : 'Silence Guide'}
                                                </span>
                                            </div>
                                        ))}
                                        {sendLoading && (
                                            <div className="text-[10px] animate-pulse text-muted-foreground italic px-2">Gathering new signals...</div>
                                        )}
                                    </div>
                                    <div className="p-4 border-t border-white/5 bg-black/20 flex gap-4">
                                        <input
                                            type="text"
                                            placeholder="Dive deeper: Why is this a trap? How can I mitigate the risk?"
                                            className="bg-transparent border-none outline-none text-sm w-full px-4 h-12 placeholder:text-muted-foreground/30"
                                            value={chatInput}
                                            onChange={(e) => setChatInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                        />
                                        <button
                                            onClick={handleSendMessage}
                                            disabled={sendLoading}
                                            className="w-12 h-12 rounded-full bg-white text-background flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                                        >
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Problem Section (The Noise) */}
            <section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-normal leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                            The world is loud. <br />
                            <em className="text-muted-foreground not-italic">Clarity is quiet.</em>
                        </h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                                    <Users className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Reddit Overload</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed mt-1">Sifting through 10,000 biased opinions doesn't equal the truth. It equals exhaustion.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                                    <BarChart3 className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">The Hype Bias</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed mt-1">Influencers sell dreams, not data. Every glossy review hid the reality you're about to face.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/5">
                                    <Undo2 className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium">Retrospective Clarity</h4>
                                    <p className="text-muted-foreground text-sm leading-relaxed mt-1">Why do we only understand our choices 5 years too late? BeforeYou gives you that clarity today.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="liquid-glass rounded-[2rem] p-1 border border-white/10 group overflow-hidden">
                        <div className="aspect-square w-full rounded-[1.8rem] overflow-hidden relative">
                            <img
                                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
                                alt="Cinematic abstract"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 text-left">
                                <div className="flex items-center gap-3 mb-2">
                                    <MessageSquareQuote className="w-4 h-4 text-white" />
                                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-60">Verified Insight</span>
                                </div>
                                <p className="text-sm italic font-light leading-relaxed">
                                    "The hardest part was sifting through the noise. BeforeYou showed me the data-points I couldn't see from just talking to people."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Prediction Engine Chart Section */}
            <section className="relative z-10 py-32 px-8 max-w-6xl mx-auto">
                <div className="space-y-16">
                    <div className="text-center space-y-4">
                        <h2 className="text-5xl md:text-6xl font-normal leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
                            The <em className="text-muted-foreground not-italic">Outcome Visualization.</em>
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Validate that your next step leads where you think it does.
                        </p>
                    </div>

                    <div className="liquid-glass rounded-[2rem] p-12 border border-white/10 max-w-5xl mx-auto relative group overflow-hidden">
                        <div className="absolute inset-0 bg-white/[0.02] group-hover:bg-transparent transition-colors" />
                        <div className="grid md:grid-cols-3 gap-12 text-left relative z-10">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-widest font-medium">
                                    <span className="w-2 h-2 rounded-full bg-green-500" /> Success Probability
                                </div>
                                <div className="text-5xl font-normal">82%</div>
                                <p className="text-xs text-muted-foreground leading-relaxed">Based on 1.2M historical data points for similar university transitions.</p>
                            </div>
                            <div className="space-y-4 border-l border-white/5 pl-12">
                                <div className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-widest font-medium">
                                    <span className="w-2 h-2 rounded-full bg-amber-500" /> Average Regret Delay
                                </div>
                                <div className="text-5xl font-normal">14mo</div>
                                <p className="text-xs text-muted-foreground leading-relaxed">The average time before a user realizes they chose the wrong path without data.</p>
                            </div>
                            <div className="space-y-4 border-l border-white/5 pl-12">
                                <div className="flex items-center gap-2 text-muted-foreground text-sm uppercase tracking-widest font-medium">
                                    <span className="w-2 h-2 rounded-full bg-blue-500" /> Confidence Score
                                </div>
                                <div className="text-5xl font-normal">High</div>
                                <p className="text-xs text-muted-foreground leading-relaxed">Cross-referenced with verified alumni outcomes across Reddit and LinkedIn Pulse.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative z-10 py-32 border-t border-white/5 bg-foreground/[0.01]">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                        {stats.length > 0 ? stats.map((stat: any, i: number) => (
                            <div key={i} className="space-y-2 group">
                                <div className="text-[10px] uppercase tracking-[0.4em] font-black text-muted-foreground opacity-50 group-hover:text-white transition-colors">{stat.category}</div>
                                <div className="text-5xl font-normal">{stat.total_count}</div>
                                <div className="flex items-center gap-2">
                                    <div className="h-[2px] flex-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500/40" style={{ width: `${stat.reliability}%` }} />
                                    </div>
                                    <span className="text-[8px] font-bold opacity-30 text-white uppercase tracking-widest">{stat.reliability}% Integrity</span>
                                </div>
                            </div>
                        )) : (
                            Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="animate-pulse space-y-4">
                                    <div className="w-20 h-2 bg-white/10 rounded" />
                                    <div className="w-32 h-10 bg-white/5 rounded" />
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="relative z-10 py-52 px-8 text-center overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.05)_0%,transparent_70%)] animate-pulse" />
                <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                    <h2 className="text-5xl md:text-7xl font-normal leading-tight mx-auto" style={{ fontFamily: "'Instrument Serif', serif" }}>
                        Make your next <em className="text-muted-foreground not-italic italic decoration-white/10 underline underline-offset-8">big move</em> with <br />
                        unflinching clarity.
                    </h2>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="group relative px-14 py-6 rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 border border-white/10 shadow-[0_0_20px_rgba(52,211,153,0.05)] hover:shadow-[0_0_40px_rgba(52,211,153,0.15)] bg-white/[0.02]"
                    >
                        {/* Sub-surface Pulse Layer */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-transparent to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute -inset-1 bg-emerald-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <span className="relative z-10 text-xl font-normal text-white uppercase tracking-[0.3em] group-hover:tracking-[0.4em] transition-all duration-500">
                            Begin Your <em className="italic not-italic underline decoration-emerald-500/30 underline-offset-8">Reality Mining Pulse</em>
                        </span>
                    </button>

                    <p className="text-muted-foreground text-xs uppercase tracking-widest opacity-40">Join 12,000+ users mining their future.</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 py-12 px-8 border-t border-white/5 text-[10px] uppercase tracking-[0.5em] text-muted-foreground text-center">
                &copy; 2026 BeforeYou Reality Engine. All Truth Verified.
            </footer>
        </div>
    );
}
