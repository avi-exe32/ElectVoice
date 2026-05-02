"use client";

import { useState } from "react";
import { Globe, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";

const COUNTRIES = [
  { name: "Australia", flag: "🇦🇺" },
  { name: "United Kingdom", flag: "🇬🇧" },
  { name: "France", flag: "🇫🇷" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "India", flag: "🇮🇳" },
  { name: "Germany", flag: "🇩🇪" },
  { name: "Canada", flag: "🇨🇦" },
  { name: "Japan", flag: "🇯🇵" },
];

export default function GlobalPage() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const handleCompare = async (country: string) => {
    setSelectedCountry(country);
    setLoading(true);
    setData(null);

    try {
      const res = await fetch("/api/global", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country })
      });
      const result = await res.json();
      setData(result.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Global Electoral Systems</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          How does the US process compare to the rest of the world? Select a country below to generate an AI-powered comparison.
        </p>
      </div>

      <div className="w-full max-w-5xl mx-auto mt-12 px-4">
        
        {/* Country Selector Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {COUNTRIES.map(c => (
            <button 
              key={c.name}
              onClick={() => handleCompare(c.name)}
              className={clsx(
                "p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border-2",
                selectedCountry === c.name ? "bg-amber/10 border-amber" : "bg-white border-gray-200 hover:border-amber/50 hover:shadow-md"
              )}
            >
              <span className="text-4xl">{c.flag}</span>
              <span className="font-bold text-navy">{c.name}</span>
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-navy">
            <Globe size={48} className="animate-spin mb-4 text-amber" />
            <p className="font-bold text-xl">Generating comparison with {selectedCountry}...</p>
          </div>
        )}

        {/* Results Data */}
        <AnimatePresence>
          {data && !loading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200"
            >
              {/* Header */}
              <div className="flex bg-navy text-white font-serif text-2xl font-bold">
                <div className="flex-1 p-6 text-center border-r border-white/20 flex items-center justify-center gap-3">
                  🇺🇸 United States
                </div>
                <div className="w-16 bg-amber flex items-center justify-center text-navy shrink-0">
                  VS
                </div>
                <div className="flex-1 p-6 text-center flex items-center justify-center gap-3">
                  {COUNTRIES.find(c => c.name === selectedCountry)?.flag} {selectedCountry}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-gray-100">
                <ComparisonRow title="System Type" us={data.systemType.us} other={data.systemType.other} />
                <ComparisonRow title="Voting Age" us={data.votingAge.us} other={data.votingAge.other} />
                <ComparisonRow title="Is Voting Compulsory?" us={data.compulsory.us} other={data.compulsory.other} />
                <ComparisonRow title="How Leaders Are Elected" us={data.electionProcess.us} other={data.electionProcess.other} />
                <ComparisonRow title="Surprising Fact" us={data.surprisingFact.us} other={data.surprisingFact.other} isHighlight />
              </div>

              {/* Summary */}
              <div className="bg-blue-50 p-8 border-t border-blue-100">
                <h3 className="font-bold text-blue-900 mb-2 uppercase tracking-wider text-sm flex items-center gap-2">
                  <Globe size={16} /> AI Non-Partisan Analysis
                </h3>
                <p className="text-blue-900 leading-relaxed text-lg">
                  {data.comparisonSummary}
                </p>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}

function ComparisonRow({ title, us, other, isHighlight = false }: any) {
  return (
    <div className={clsx("flex flex-col md:flex-row relative", isHighlight && "bg-amber/5")}>
      <div className="md:w-1/2 p-6 md:pr-32 md:border-r border-gray-100">
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block md:hidden">United States - {title}</div>
        <p className="text-gray-800 leading-relaxed">{us}</p>
      </div>
      
      {/* Center Label (Hidden on Mobile) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 bg-white border border-gray-200 px-4 py-1.5 rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest z-10 shadow-sm whitespace-nowrap">
        {title}
      </div>

      <div className="md:w-1/2 p-6 md:pl-32">
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block md:hidden">Other Country - {title}</div>
        <p className="text-gray-800 leading-relaxed">{other}</p>
      </div>
    </div>
  );
}
