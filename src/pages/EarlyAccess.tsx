import React from "react";
import { CheckCircle2, Mail, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function EarlyAccess() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-32 flex flex-col items-center text-center space-y-16">
      
      <div className="space-y-6 animate-fade-rise">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] uppercase tracking-[0.3em] font-black text-emerald-400">
           Reality Intelligence Network • Alpha
        </div>
        <h1 className="text-6xl md:text-8xl font-normal leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
          See before <br />
          <em className="text-muted-foreground not-italic">the world chooses.</em>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto font-light leading-relaxed">
          The BeforeYou Reality Engine is currently in private alpha. 
          Members receive the first-strike intelligence reports and private simulation credits.
        </p>
      </div>

      {!submitted ? (
        <form 
          onSubmit={handleSubmit}
          className="w-full max-w-md animate-fade-rise-delay space-y-4"
        >
           <div className="relative group">
              <div className="absolute inset-0 bg-white/5 blur-xl group-focus-within:bg-emerald-500/5 transition-colors" />
              <div className="liquid-glass relative flex items-center gap-4 rounded-2xl px-6 py-4 border border-white/5 group-focus-within:border-emerald-500/30 transition-all">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <input 
                      type="email" 
                      required
                      placeholder="Enter your terminal email..." 
                      className="bg-transparent border-none outline-none text-foreground text-sm w-full placeholder:text-muted-foreground/40"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                  />
              </div>
           </div>
           <button 
             type="submit"
             className="w-full py-4 rounded-2xl bg-white text-background text-xs uppercase tracking-[0.2em] font-black hover:scale-[1.02] active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.05)]"
           >
              Request Access
           </button>
           <p className="text-[9px] uppercase tracking-widest text-muted-foreground opacity-40">Zero-spam. Exclusive pulses only.</p>
        </form>
      ) : (
        <div className="liquid-glass p-12 rounded-[3rem] border border-emerald-500/20 bg-emerald-500/5 space-y-6 animate-pulse">
           <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mx-auto shadow-[0_0_30px_#10b981]">
              <CheckCircle2 className="w-8 h-8 text-white" />
           </div>
           <div className="space-y-2">
              <h3 className="text-2xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Terminal Linked.</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">You are #12,842 in the reality queue.</p>
           </div>
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl pt-20 animate-fade-rise-delay-2 text-left">
         <div className="space-y-4 p-8 rounded-[2rem] border border-white/5 bg-white/[0.01]">
            <Zap className="w-5 h-5 text-emerald-400" />
            <h4 className="text-sm font-bold uppercase tracking-widest">Early Pulse</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">Get reality reports 48 hours before the public release on macro-decisions.</p>
         </div>
         <div className="space-y-4 p-8 rounded-[2rem] border border-white/5 bg-white/[0.01]">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <h4 className="text-sm font-bold uppercase tracking-widest">Priority Synthesis</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">Faster mining speeds on the Truth Pulse with dedicated alpha-compute.</p>
         </div>
         <div className="space-y-4 p-8 rounded-[2rem] border border-white/5 bg-white/[0.01]">
            <Zap className="w-5 h-5 text-amber-400" />
            <h4 className="text-sm font-bold uppercase tracking-widest">Decision Graph</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">Contribute verified outcomes to the global intelligence network anonymously.</p>
         </div>
      </div>

    </div>
  );
}
