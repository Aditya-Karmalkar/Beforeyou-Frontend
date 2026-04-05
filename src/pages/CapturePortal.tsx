import React from "react";
import axios from "axios";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const API_BASE = "http://localhost:5001/api";

export default function CapturePortal() {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    decision: "",
    result: "",
    score: 8,
    category: "Career"
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await axios.post(`${API_BASE}/outcomes`, formData);
      setSubmitted(true);
      setSubmitting(false);
    } catch (err) {
      console.error("Failed to submit outcome:", err);
      setSubmitting(false);
      alert("Submission failed. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 animate-fade-rise">
        <CheckCircle2 className="w-20 h-20 text-green-500 mb-8" />
        <h2 className="text-5xl font-normal mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Tapestry updated.
        </h2>
        <p className="text-muted-foreground text-lg max-w-md">
          Your outcome has been integrated into the Decision Graph. Someone else will soon see the truth because of you.
        </p>
        <button 
          onClick={() => window.location.href = "/"}
          className="mt-12 liquid-glass px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:scale-105 transition-transform"
        >
          Back to Reality
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 min-h-[80vh]">
      <div className="space-y-4 mb-16 text-center">
        <div className="text-xs uppercase tracking-[0.4em] text-muted-foreground font-black opacity-50">Phase 2 • Capture Portal</div>
        <h1 className="text-6xl font-normal" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Record the <em className="text-muted-foreground not-italic">aftermath.</em>
        </h1>
      </div>

      <div className="liquid-glass rounded-[2.5rem] p-12 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
           <div 
             className="h-full bg-white transition-all duration-700" 
             style={{ width: `${(step / 3) * 100}%` }} 
           />
        </div>

        {step === 1 && (
          <div className="space-y-10 animate-fade-in">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">01 • THE DECISION</label>
              <h3 className="text-2xl font-light">What was the choice you made?</h3>
              <input 
                autoFocus
                className="w-full bg-transparent border-b border-white/10 py-6 text-3xl outline-none focus:border-white transition-colors font-light"
                placeholder="e.g. I chose to join PES over IIT..."
                value={formData.decision}
                onChange={(e) => setFormData({...formData, decision: e.target.value})}
              />
            </div>
            
            <div className="flex justify-end pt-10">
              <button 
                disabled={!formData.decision}
                onClick={() => setStep(2)}
                className="group flex items-center gap-4 text-sm uppercase tracking-widest font-bold disabled:opacity-30"
              >
                Next Phase <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-10 animate-fade-in">
            <div className="space-y-4">
              <label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">02 • THE REALITY</label>
              <h3 className="text-2xl font-light">What actually happened?</h3>
              <textarea 
                autoFocus
                className="w-full bg-transparent border-b border-white/10 py-6 text-2xl outline-none focus:border-white transition-colors font-light min-h-[150px] resize-none"
                placeholder="Be honest. Did it meet your expectations?"
                value={formData.result}
                onChange={(e) => setFormData({...formData, result: e.target.value})}
              />
            </div>
            
            <div className="flex justify-between pt-10">
              <button onClick={() => setStep(1)} className="text-sm uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">Back</button>
              <button 
                disabled={!formData.result}
                onClick={() => setStep(3)}
                className="group flex items-center gap-4 text-sm uppercase tracking-widest font-bold disabled:opacity-30"
              >
                Final Step <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10 animate-fade-in">
            <div className="space-y-8">
              <label className="text-[10px] uppercase tracking-widest font-black text-muted-foreground">03 • THE SCORE</label>
              <h3 className="text-2xl font-light">Overall Satisfaction (1-10)</h3>
              
              <div className="flex justify-between gap-4">
                 {[1,2,3,4,5,6,7,8,9,10].map(s => (
                   <button 
                     key={s}
                     onClick={() => setFormData({...formData, score: s})}
                     className={cn(
                       "flex-1 aspect-square rounded-xl border border-white/5 flex items-center justify-center text-xl transition-all",
                       formData.score === s ? "bg-white text-background scale-110" : "hover:bg-white/5"
                     )}
                   >
                     {s}
                   </button>
                 ))}
              </div>
            </div>

            <div className="space-y-4 pt-10 border-t border-white/5">
                <p className="text-xs text-muted-foreground italic">By submitting, you agree to anonymously share this outcome with the BeforeYou decision engine.</p>
                <button 
                    disabled={submitting}
                    onClick={handleSubmit}
                    className="w-full liquid-glass py-6 rounded-full text-lg font-bold hover:bg-white hover:text-background transition-all flex items-center justify-center gap-3"
                >
                    {submitting ? "Integrating with Graph..." : "Commit to Tapestry"}
                    <CheckCircle2 className="w-5 h-5" />
                </button>
                <button onClick={() => setStep(2)} className="w-full text-center text-xs uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity mt-4">Change Reality Text</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
