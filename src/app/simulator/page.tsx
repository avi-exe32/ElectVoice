"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight, Download, CheckCircle } from "lucide-react";
import html2canvas from "html2canvas";
import clsx from "clsx";

const STATES = [
  "California", "Texas", "Florida", "New York", "Pennsylvania", "Ohio"
];

export default function Simulator() {
  const [step, setStep] = useState(1);
  const [selectedState, setSelectedState] = useState("");
  const [votes, setVotes] = useState<Record<string, string>>({});
  const summaryRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleVote = (race: string, candidate: string) => {
    setVotes(prev => ({ ...prev, [race]: candidate }));
  };

  const handleNext = () => {
    if (step === 1 && !selectedState) return;
    if (step === 2 && Object.keys(votes).length < 3) return;
    setStep(prev => prev + 1);
  };

  const downloadSummary = async () => {
    if (!summaryRef.current) return;
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(summaryRef.current, { scale: 2 });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = "my-ballot-summary.png";
      link.click();
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      
      {/* Progress Indicator */}
      <div className="flex items-center justify-center mb-12 gap-2">
        {[1, 2, 3, 4].map(num => (
          <div key={num} className="flex items-center">
            <div className={clsx("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors", 
              step >= num ? "bg-amber text-navy" : "bg-gray-200 text-gray-500",
              step === num && "ring-4 ring-amber/30"
            )}>
              {num}
            </div>
            {num < 4 && <div className={clsx("w-12 h-1 transition-colors", step > num ? "bg-amber" : "bg-gray-200")} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {/* Step 1: State Selection */}
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -50 }}
            className="bg-white rounded-3xl shadow-lg border border-gray-100 p-10 text-center max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-4xl font-bold text-navy mb-4">Where are you voting?</h2>
            <p className="text-gray-600 mb-8">Election rules and ballot measures change depending on where you live. Pick a state to start the simulation.</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8 text-left">
              {STATES.map(state => (
                <button 
                  key={state}
                  onClick={() => setSelectedState(state)}
                  className={clsx("p-4 rounded-xl border-2 transition-all font-bold", selectedState === state ? "border-amber bg-amber/10 text-navy" : "border-gray-200 text-gray-600 hover:border-gray-300")}
                >
                  {state}
                </button>
              ))}
            </div>

            <button 
              onClick={handleNext} disabled={!selectedState}
              className="bg-navy text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-navy/90 disabled:opacity-50 transition-all"
            >
              Continue to Ballot <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {/* Step 2: Simulated Ballot UI */}
        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            className="w-full flex gap-8"
          >
            {/* Ballot Card */}
            <div className="flex-1 bg-[#fdfbf7] rounded-none border border-gray-300 shadow-md p-8 relative" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 19px, #e5e7eb 20px)', backgroundSize: '100% 20px' }}>
              <div className="absolute top-0 left-0 w-full h-4 bg-red-600"></div>
              
              <div className="text-center mb-8 pt-4">
                <h2 className="font-serif text-3xl font-bold uppercase tracking-wider">Official Ballot</h2>
                <p className="font-mono text-sm text-gray-500 mt-2">State of {selectedState} • General Election</p>
              </div>

              <BallotRace 
                title="President and Vice President" 
                instructions="Vote for 1"
                options={["Candidate A (Blue Party)", "Candidate B (Red Party)", "Candidate C (Independent)"]}
                selected={votes["President"]}
                onSelect={(val: string) => handleVote("President", val)}
              />

              <BallotRace 
                title="United States Senator" 
                instructions="Vote for 1"
                options={["Candidate X (Blue Party)", "Candidate Y (Red Party)"]}
                selected={votes["Senate"]}
                onSelect={(val: string) => handleVote("Senate", val)}
              />

              <BallotRace 
                title="State Proposition 1" 
                instructions="Funding for Public Parks"
                options={["Yes", "No"]}
                selected={votes["Prop1"]}
                onSelect={(val: string) => handleVote("Prop1", val)}
              />

              <div className="mt-10 flex justify-end">
                <button 
                  onClick={handleNext} disabled={Object.keys(votes).length < 3}
                  className="bg-green-600 text-white px-8 py-3 rounded font-bold shadow-sm hover:bg-green-700 disabled:opacity-50 transition-all uppercase tracking-wide"
                >
                  Cast Ballot
                </button>
              </div>
            </div>

            {/* AI Tooltip Panel */}
            <div className="w-80 shrink-0">
              <div className="bg-navy text-white p-6 rounded-2xl shadow-lg sticky top-24">
                <h3 className="font-bold text-amber mb-2 flex items-center gap-2">CivicBot Guide</h3>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">
                  This is what a standard paper ballot looks like! You fill in the bubble completely next to your choice. 
                  Notice how there are federal races (President), state races (Senate), and local measures (Proposition 1) all on the same paper.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Vote Animation Flow */}
        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-4xl font-bold text-navy mb-12 text-center">How Your Vote is Counted</h2>

            <div className="flex flex-col items-center gap-4 w-full">
              <FlowStep delay={0.5} title="1. Your Polling Place" desc="Your ballot is securely scanned and stored." />
              <div className="h-12 border-l-2 border-dashed border-gray-400"></div>
              <FlowStep delay={1.5} title="2. County Tabulation" desc="Local officials combine results from all precincts." />
              <div className="h-12 border-l-2 border-dashed border-gray-400"></div>
              <FlowStep delay={2.5} title={`3. ${selectedState} State Total`} desc="The state certifies the popular vote winner." />
              <div className="h-12 border-l-2 border-dashed border-gray-400"></div>
              <FlowStep delay={3.5} title="4. Electoral College" desc={`State's electors cast their votes for ${votes["President"]}.`} />
            </div>

            <motion.button 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5 }}
              onClick={handleNext}
              className="mt-12 bg-amber text-navy px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-yellow-400 transition-all shadow-lg"
            >
              See Final Results <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        )}

        {/* Step 4: Summary Card */}
        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto"
          >
            <div ref={summaryRef} className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
              <div className="bg-navy p-8 text-center text-white">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
                  <CheckCircle size={32} />
                </div>
                <h2 className="font-serif text-3xl font-bold mb-2">I Voted!</h2>
                <p className="text-gray-300">Proudly participated in the {selectedState} General Election.</p>
              </div>
              
              <div className="p-8 bg-gray-50">
                <h3 className="font-bold text-gray-500 uppercase tracking-wider text-sm mb-4">My Choices</h3>
                <div className="space-y-4">
                  <ResultRow title="President" value={votes["President"]} />
                  <ResultRow title="Senate" value={votes["Senate"]} />
                  <ResultRow title="Prop 1" value={votes["Prop1"]} />
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                  <p className="font-serif font-bold text-navy text-xl">ElectVoice Simulator</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <button 
                onClick={downloadSummary} disabled={isDownloading}
                className="bg-navy text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-navy/90 transition-colors"
              >
                <Download size={18} /> {isDownloading ? "Saving..." : "Save Image to Share"}
              </button>
              <button 
                onClick={() => { setStep(1); setVotes({}); setSelectedState(""); }}
                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-full font-bold hover:bg-gray-300 transition-colors"
              >
                Start Over
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

function BallotRace({ title, instructions, options, selected, onSelect }: any) {
  return (
    <div className="mb-8 p-4 border-2 border-black bg-white rounded-sm">
      <div className="border-b-2 border-black pb-2 mb-4 bg-gray-100 p-2">
        <h3 className="font-bold text-lg uppercase">{title}</h3>
        <p className="text-xs italic">{instructions}</p>
      </div>
      <div className="space-y-3">
        {options.map((opt: string) => (
          <div key={opt} onClick={() => onSelect(opt)} className="flex items-center gap-4 cursor-pointer group p-2 hover:bg-blue-50 transition-colors">
            <div className="w-8 h-6 border-2 border-black rounded-full flex items-center justify-center bg-white shrink-0">
              {selected === opt && <div className="w-5 h-3 bg-black rounded-full"></div>}
            </div>
            <span className="font-medium text-lg uppercase tracking-wide group-hover:text-blue-800">{opt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowStep({ title, desc, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 w-full max-w-md text-center relative z-10"
    >
      <h3 className="font-bold text-navy text-xl mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </motion.div>
  );
}

function ResultRow({ title, value }: any) {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <span className="font-medium text-gray-500">{title}</span>
      <span className="font-bold text-navy">{value}</span>
    </div>
  );
}
