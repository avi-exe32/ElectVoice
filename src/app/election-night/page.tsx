"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import confetti from "canvas-confetti";

// Base safe electoral votes (approximate for simulation)
const SAFE_DEM = 226;
const SAFE_REP = 219;
const WIN_THRESHOLD = 270;

const SWING_STATES = [
  { id: "PA", name: "Pennsylvania", votes: 19 },
  { id: "GA", name: "Georgia", votes: 16 },
  { id: "NC", name: "North Carolina", votes: 16 },
  { id: "MI", name: "Michigan", votes: 15 },
  { id: "AZ", name: "Arizona", votes: 11 },
  { id: "WI", name: "Wisconsin", votes: 10 },
  { id: "NV", name: "Nevada", votes: 6 },
];

type Party = "DEM" | "REP" | "TOSS_UP";

export default function ElectionNightPage() {
  const [states, setStates] = useState<Record<string, Party>>(() => {
    const initial: Record<string, Party> = {};
    SWING_STATES.forEach(s => initial[s.id] = "TOSS_UP");
    return initial;
  });

  const toggleState = (id: string) => {
    setStates(prev => {
      const current = prev[id];
      let next: Party = "DEM";
      if (current === "TOSS_UP") next = "DEM";
      else if (current === "DEM") next = "REP";
      else if (current === "REP") next = "TOSS_UP";
      
      return { ...prev, [id]: next };
    });
  };

  const { demVotes, repVotes, uncalled } = useMemo(() => {
    let dem = SAFE_DEM;
    let rep = SAFE_REP;
    let unc = 0;

    SWING_STATES.forEach(s => {
      if (states[s.id] === "DEM") dem += s.votes;
      else if (states[s.id] === "REP") rep += s.votes;
      else unc += s.votes;
    });

    return { demVotes: dem, repVotes: rep, uncalled: unc };
  }, [states]);

  const demWin = demVotes >= WIN_THRESHOLD;
  const repWin = repVotes >= WIN_THRESHOLD;

  // Trigger celebration
  useMemo(() => {
    if (demWin || repWin) {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: demWin ? ['#3b82f6', '#1d4ed8'] : ['#ef4444', '#b91c1c']
      });
    }
  }, [demWin, repWin]);

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10 shadow-md">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Election Night Simulator</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Build your own path to 270. Click the swing states to assign them and see who wins the Electoral College.
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto mt-12 px-4">
        
        {/* Progress Bar Header */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mb-12">
          <div className="flex justify-between items-end mb-6">
            <div className="text-left">
              <h2 className="font-bold text-2xl text-blue-600">Democrat</h2>
              <p className="text-5xl font-extrabold text-navy">{demVotes}</p>
            </div>
            <div className="text-center flex flex-col items-center">
              <span className="text-gray-400 font-bold uppercase tracking-widest text-sm mb-1">To Win</span>
              <div className="bg-gray-100 text-gray-800 font-bold px-4 py-2 rounded-full text-xl flex items-center gap-2 border border-gray-200">
                <Trophy size={20} className="text-amber" /> 270
              </div>
            </div>
            <div className="text-right">
              <h2 className="font-bold text-2xl text-red-600">Republican</h2>
              <p className="text-5xl font-extrabold text-navy">{repVotes}</p>
            </div>
          </div>

          {/* The Bar */}
          <div className="w-full h-12 bg-gray-200 rounded-full flex overflow-hidden relative shadow-inner">
            {/* 270 Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-black z-10 -translate-x-1/2 flex flex-col items-center justify-center">
            </div>
            
            <motion.div 
              className="h-full bg-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${(demVotes / 538) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
            <div className="h-full bg-gray-200 flex-1" />
            <motion.div 
              className="h-full bg-red-600"
              initial={{ width: 0 }}
              animate={{ width: `${(repVotes / 538) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="flex justify-between text-sm font-bold text-gray-500 mt-4 px-2">
            <span>Base: {SAFE_DEM}</span>
            <span>Uncalled: {uncalled}</span>
            <span>Base: {SAFE_REP}</span>
          </div>
        </div>

        {/* Victory Message */}
        {demWin && (
          <div className="bg-blue-100 border-l-4 border-blue-600 text-blue-800 p-6 rounded-r-xl mb-12 shadow-sm font-bold text-xl flex items-center gap-4">
            <Trophy size={28} className="text-blue-600" />
            The Democratic Candidate has crossed 270 electoral votes and won the election!
          </div>
        )}
        {repWin && (
          <div className="bg-red-100 border-l-4 border-red-600 text-red-800 p-6 rounded-r-xl mb-12 shadow-sm font-bold text-xl flex items-center gap-4">
            <Trophy size={28} className="text-red-600" />
            The Republican Candidate has crossed 270 electoral votes and won the election!
          </div>
        )}

        {/* Swing States Grid */}
        <h3 className="font-serif text-3xl font-bold text-navy mb-6 text-center">Battleground States</h3>
        <p className="text-center text-gray-500 mb-8 font-medium">Click a state to toggle its winner (Democrat → Republican → Toss Up)</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SWING_STATES.map(state => {
            const status = states[state.id];
            return (
              <button
                key={state.id}
                onClick={() => toggleState(state.id)}
                className={clsx(
                  "p-6 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all shadow-sm hover:shadow-md active:scale-95",
                  status === "DEM" ? "bg-blue-50 border-blue-500" :
                  status === "REP" ? "bg-red-50 border-red-500" :
                  "bg-white border-gray-200 hover:border-gray-300"
                )}
              >
                <div className="text-3xl font-extrabold text-navy opacity-20 absolute top-4 left-4">{state.id}</div>
                <h4 className="font-bold text-lg text-gray-800 z-10">{state.name}</h4>
                <div className="flex items-center gap-2 z-10">
                  <span className="text-2xl font-black text-navy">{state.votes}</span>
                  <span className="text-sm font-bold text-gray-500 uppercase">EVs</span>
                </div>
                <div className={clsx(
                  "mt-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-10",
                  status === "DEM" ? "bg-blue-600 text-white" :
                  status === "REP" ? "bg-red-600 text-white" :
                  "bg-gray-200 text-gray-600"
                )}>
                  {status === "TOSS_UP" ? "Toss Up" : status}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </main>
  );
}
