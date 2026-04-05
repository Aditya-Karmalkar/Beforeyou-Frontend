import React from "react";

interface GlossaryItem {
  word: string;
  definition: string;
  relevance: string;
}

interface RealityDecoderProps {
  text: string;
  glossary?: GlossaryItem[];
}

export const RealityDecoder: React.FC<RealityDecoderProps> = ({ text, glossary = [] }) => {
  if (!text || !glossary || glossary.length === 0) return <>{text}</>;

  // Sort words by length descending to avoid partial matches
  const sortedGlossary = [...glossary].sort((a, b) => b.word.length - a.word.length);
  
  let parts: React.ReactNode[] = [text];
  
  sortedGlossary.forEach((item) => {
    const newParts: React.ReactNode[] = [];
    const regex = new RegExp(`(${item.word})`, 'gi');
    
    parts.forEach(part => {
      if (typeof part !== 'string') {
        newParts.push(part);
        return;
      }
      
      const splitParts = part.split(regex);
      splitParts.forEach((sp, i) => {
        if (sp.toLowerCase() === item.word.toLowerCase()) {
          newParts.push(
            <span key={`${item.word}-${i}`} className="relative group/term cursor-help inline-block">
              <span className="underline decoration-dotted decoration-foreground/30 hover:decoration-blue-400 transition-colors">
                {sp}
              </span>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 bg-background/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover/term:opacity-100 group-hover/term:translate-y-0 transition-all z-[150] text-left ring-shadow">
                  <div className="text-[10px] uppercase tracking-widest font-black text-blue-400 mb-1">Reality Decoder</div>
                  <div className="text-xs font-semibold text-white mb-1.5">{item.word}</div>
                  <div className="text-[11px] text-foreground/60 leading-relaxed font-light mb-2">{item.definition}</div>
                  <div className="pt-2 border-t border-white/5 text-[9px] text-muted-foreground italic leading-tight">
                      {item.relevance}
                  </div>
                  <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-background border-r border-b border-white/10 rotate-45" />
              </div>
            </span>
          );
        } else if (sp) {
          newParts.push(sp);
        }
      });
    });
    parts = newParts;
  });
  
  return <>{parts}</>;
};
