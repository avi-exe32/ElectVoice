"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Check, X, RefreshCw } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

const QUESTIONS = [
  { id: 1, text: "The government should aggressively transition to renewable energy to combat climate change, even if it costs fossil fuel jobs." },
  { id: 2, text: "Taxes on corporations and high-income earners should be significantly increased to fund social programs." },
  { id: 3, text: "Healthcare should be a universal right provided by a single-payer government system rather than private insurance." },
  { id: 4, text: "The military budget should be reduced to increase funding for domestic infrastructure and education." },
  { id: 5, text: "Regulations on businesses should be minimized to promote free market economic growth." },
];

export default function MatcherPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ question: string, answer: string }[]>([]);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnswer = async (answer: "Agree" | "Disagree") => {
    const newAnswers = [...answers, { question: QUESTIONS[currentIndex].text, answer }];
    setAnswers(newAnswers);

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      await fetchAlignment(newAnswers);
    }
  };

  const fetchAlignment = async (finalAnswers: any[]) => {
    setLoading(true);
    try {
      const res = await fetch("/api/matcher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers })
      });
      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10 shadow-md">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Candidate Matcher</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Swipe through policy statements to discover your political alignment.
        </p>
      </div>

      <div className="flex-1 w-full flex items-center justify-center p-6 mt-10">
        <div className="w-full max-w-md relative">
          
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                className="w-full min-h-[400px] bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-8 text-center"
              >
                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">
                  Issue {currentIndex + 1} of {QUESTIONS.length}
                </div>
                
                <h2 className="text-2xl font-serif font-bold text-navy mb-12 leading-relaxed">
                  "{QUESTIONS[currentIndex].text}"
                </h2>

                <div className="flex gap-6 w-full mt-auto">
                  <button 
                    onClick={() => handleAnswer("Disagree")}
                    className="flex-1 py-4 rounded-full border-2 border-red-200 text-red-600 font-bold flex justify-center items-center gap-2 hover:bg-red-50 hover:border-red-300 transition-all active:scale-95"
                  >
                    <X size={20} /> Disagree
                  </button>
                  <button 
                    onClick={() => handleAnswer("Agree")}
                    className="flex-1 py-4 rounded-full border-2 border-green-200 text-green-600 font-bold flex justify-center items-center gap-2 hover:bg-green-50 hover:border-green-300 transition-all active:scale-95"
                  >
                    <Check size={20} /> Agree
                  </button>
                </div>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="w-full min-h-[400px] flex flex-col items-center justify-center text-navy"
              >
                <div className="w-16 h-16 border-4 border-amber border-t-transparent rounded-full animate-spin mb-6"></div>
                <h2 className="text-xl font-bold">Analyzing your alignment...</h2>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                className={clsx(
                  "w-full rounded-3xl shadow-2xl p-8 text-center flex flex-col items-center justify-center text-white bg-gradient-to-br",
                  result.colorGradient || "from-blue-600 to-indigo-800"
                )}
              >
                <h2 className="font-serif text-3xl font-bold mb-4">{result.alignmentTitle}</h2>
                <p className="text-lg opacity-90 leading-relaxed mb-8">{result.summary}</p>
                
                <div className="w-full bg-white/20 rounded-2xl p-6 mb-8 backdrop-blur-sm">
                  <h3 className="font-bold uppercase tracking-widest text-sm mb-4">Your Top Issues</h3>
                  <div className="flex flex-col gap-3 text-left">
                    {result.keyIssues.map((issue: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                        <span className="font-medium">{issue}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={reset}
                  className="bg-white text-navy px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
                >
                  <RefreshCw size={18} /> Retake Quiz
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>
      </div>
    </main>
  );
}
