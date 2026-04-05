import React from "react";
import { Quote, Eye, ShieldCheck, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 animate-fade-rise">
      
      {/* Manifesto Intro */}
      <div className="space-y-16 text-center mb-32">
        <div className="space-y-4">
          <div className="text-[10px] uppercase tracking-[0.5em] text-muted-foreground font-black opacity-30 italic">BeforeYou • Manifesto</div>
          <h1 className="text-7xl font-normal leading-[0.95]" style={{ fontFamily: "'Instrument Serif', serif" }}>
            The <em className="text-muted-foreground not-italic underline decoration-white/10 underline-offset-8">Truth</em> is an <br />
            <em className="text-muted-foreground not-italic">aggregate of outcomes.</em>
          </h1>
        </div>

        <div className="relative p-12 liquid-glass rounded-[3rem] border border-white/5 space-y-8 group overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 blur-3xl -translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform" />
            <Quote className="w-12 h-12 text-white/10 mx-auto -mb-6" />
            <p className="text-2xl font-light leading-relaxed max-w-2xl mx-auto italic">
              "We spend the first half of our lives making decisions we'll regret in the second half. This is the noise. BeforeYou is the silence where the truth is found."
            </p>
        </div>
      </div>

      {/* The Mission Core */}
      <div className="grid md:grid-cols-2 gap-20 items-start">
        <div className="space-y-10">
            <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-black opacity-40 italic">01 • The Problem</h4>
                <h2 className="text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Hyped Expectations.</h2>
                <p className="text-muted-foreground leading-relaxed font-light">
                    In a world of influencers and glossy reviews, every path you see is optimized for consumption, not reality. You're sold the destination, but never shown the actual experience of others who walked it before you.
                </p>
            </div>
            
            <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-black opacity-40 italic">02 • The Silence</h4>
                <h2 className="text-4xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Privacy in the Graph.</h2>
                <p className="text-muted-foreground leading-relaxed font-light">
                    Decision-making shouldn't be social. It should be personal. BeforeYou uses decentralized nodes to protect your identity while aggregating your outcome for the benefit of the community.
                </p>
            </div>
        </div>

        <div className="space-y-12 pt-10">
            <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-full liquid-glass border border-white/10 flex items-center justify-center shrink-0">
                    <Eye className="w-6 h-6 opacity-60" />
                </div>
                <div>
                   <h5 className="text-lg font-medium mb-1">Clarity First</h5>
                   <p className="text-sm text-muted-foreground leading-relaxed italic opacity-80">Stripping away the noise of Reddit and influencer reviews to show you the cold, hard data of outcomes.</p>
                </div>
            </div>
            <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-full liquid-glass border border-white/10 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 opacity-60" />
                </div>
                <div>
                   <h5 className="text-lg font-medium mb-1">Ethics & Truth</h5>
                   <p className="text-sm text-muted-foreground leading-relaxed italic opacity-80">Our engine is built on absolute transparency. No hidden metrics. No corporate influence.</p>
                </div>
            </div>
            <div className="flex gap-6 items-start">
                <div className="w-14 h-14 rounded-full liquid-glass border border-white/10 flex items-center justify-center shrink-0">
                    <Heart className="w-6 h-6 opacity-60" />
                </div>
                <div>
                   <h5 className="text-lg font-medium mb-1">Human Tapestry</h5>
                   <p className="text-sm text-muted-foreground leading-relaxed italic opacity-80">Connecting humanity through the honest aftermath of the world most important choices.</p>
                </div>
            </div>
        </div>
      </div>

      {/* Final Call */}
      <div className="mt-40 text-center space-y-10 py-32 border-t border-white/5">
         <h3 className="text-5xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>Be the signal <br /><em className="text-muted-foreground not-italic">in the silence.</em></h3>
         <button 
           onClick={() => window.location.href = "/capture"}
           className="liquid-glass px-12 py-5 rounded-full text-base uppercase tracking-widest font-black hover:scale-105 transition-transform border border-white/10"
         >
            Join the Lab
         </button>
      </div>

    </div>
  );
}
