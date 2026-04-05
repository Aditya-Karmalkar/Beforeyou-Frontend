import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative z-10 py-24 px-8 border-t border-white/5 bg-background/50 backdrop-blur-3xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="space-y-4">
          <div 
            className="text-4xl tracking-tight text-foreground" 
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            BeforeYou<sup className="text-[12px] ml-0.5 font-sans font-medium opacity-50">™</sup>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-black">Expectation Engine • Phase 2 Core (India)</p>
            <p className="text-[10px] text-muted-foreground uppercase opacity-40">Build 0.2.1 • Alpha Release</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-x-20 gap-y-10">
          <div className="space-y-6">
            <h5 className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-black opacity-30">Platform</h5>
            <ul className="space-y-4">
              <li><Link to="/engine" className="text-sm font-medium hover:text-muted-foreground transition-colors">Career Engine</Link></li>
              <li><Link to="/graph" className="text-sm font-medium hover:text-muted-foreground transition-colors">College Graph</Link></li>
              <li><Link to="/studio" className="text-sm font-medium hover:text-muted-foreground transition-colors">Studio Portal</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-black opacity-30">Manifesto</h5>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors">The Problem</Link></li>
              <li><Link to="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors">Research</Link></li>
              <li><Link to="/about" className="text-sm font-medium hover:text-muted-foreground transition-colors">Vision</Link></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h5 className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-black opacity-30">Connect</h5>
            <ul className="space-y-4 flex flex-col items-start">
              <li><a href="#" className="text-sm font-medium hover:text-muted-foreground transition-colors border-b border-white/10 pb-0.5">X / Twitter</a></li>
              <li><a href="#" className="text-sm font-medium hover:text-muted-foreground transition-colors border-b border-white/10 pb-0.5">Reach Us</a></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-muted-foreground/30 font-medium">
          <span>© 2026 BeforeYou Expectation Lab</span>
          <div className="flex gap-8">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Ethics</a>
          </div>
      </div>
    </footer>
  );
}
