"use client";

import { useState, useEffect } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { scaleLinear } from "d3-scale";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info, Calendar } from "lucide-react";
import clsx from "clsx";

const geoUrl = "/features.json";

// Mock data for the map
const stateData: Record<string, any> = {
  "California": { id: "CA", lean: -20, ev: 54, deadline: "15 days before", fact: "CA has the most electoral votes." },
  "Texas": { id: "TX", lean: 15, ev: 40, deadline: "30 days before", fact: "TX has gained the most EV recently." },
  "Florida": { id: "FL", lean: 5, ev: 30, deadline: "29 days before", fact: "A famous swing state historically." },
  "New York": { id: "NY", lean: -15, ev: 28, deadline: "10 days before", fact: "NY EV count has been shrinking." },
  "Pennsylvania": { id: "PA", lean: 1, ev: 19, deadline: "15 days before", fact: "The ultimate battleground state." },
  // Default values for other states
};

export default function MapView() {
  const [selectedState, setSelectedState] = useState<any | null>(null);
  const [viewMode, setViewMode] = useState<"2024" | "historical">("2024");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const colorScale = scaleLinear<string>()
    .domain([-20, 0, 20])
    .range(["#2563eb", "#d1d5db", "#dc2626"]); // Blue to Gray to Red

  const getColor = (geo: any) => {
    const stateName = geo.properties.name;
    const data = stateData[stateName] || { lean: 0 };
    return colorScale(data.lean);
  };

  const handleStateClick = (geo: any) => {
    const stateName = geo.properties.name;
    const data = stateData[stateName] || { 
      id: "US", lean: 0, ev: 3, deadline: "Check local laws", fact: "No data available for this state." 
    };
    setSelectedState({ name: stateName, ...data });
  };

  const handleAskChatbot = () => {
    const prompt = `Tell me about the election history and voting process in ${selectedState?.name}.`;
    navigator.clipboard.writeText(prompt);
    alert(`Copied: "${prompt}"\n\nPaste this in CivicBot!`);
  };

  if (!mounted) return null;

  return (
    <div className="relative w-full flex flex-col lg:flex-row gap-8 p-6">
      
      {/* Map Section */}
      <div className="flex-1 bg-white rounded-3xl shadow-lg border border-gray-100 p-4 md:p-8 relative overflow-hidden min-h-[500px]">
        <div className="absolute top-6 left-6 z-10 flex gap-2 bg-white/80 backdrop-blur-sm p-1.5 rounded-full border border-gray-200 shadow-sm">
          <button 
            onClick={() => setViewMode("2024")}
            className={clsx("px-4 py-1.5 rounded-full text-sm font-bold transition-colors", viewMode === "2024" ? "bg-navy text-white" : "text-gray-600 hover:bg-gray-100")}
          >
            2024 Results
          </button>
          <button 
            onClick={() => setViewMode("historical")}
            className={clsx("px-4 py-1.5 rounded-full text-sm font-bold transition-colors", viewMode === "historical" ? "bg-navy text-white" : "text-gray-600 hover:bg-gray-100")}
          >
            Historical Swing
          </button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 right-6 z-10 bg-white/90 backdrop-blur-sm p-4 rounded-xl border border-gray-200 shadow-sm text-xs font-medium flex items-center gap-2">
          <span>Lean D</span>
          <div className="h-3 w-24 rounded-full bg-gradient-to-r from-blue-600 via-gray-300 to-red-600"></div>
          <span>Lean R</span>
        </div>

        <ComposableMap projection="geoAlbersUsa" className="w-full h-full mt-10">
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getColor(geo)}
                  stroke="#ffffff"
                  strokeWidth={0.5}
                  onClick={() => handleStateClick(geo)}
                  className="hover:opacity-80 hover:stroke-navy hover:stroke-2 transition-all cursor-pointer outline-none"
                />
              ))
            }
          </Geographies>
        </ComposableMap>
      </div>

      {/* Slide-in State Info Panel */}
      <div className="w-full lg:w-[400px] shrink-0 relative">
        <AnimatePresence mode="wait">
          {selectedState ? (
            <motion.div
              key="panel"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 h-full flex flex-col sticky top-24"
            >
              <button 
                onClick={() => setSelectedState(null)}
                className="absolute top-6 right-6 text-gray-400 hover:text-navy transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="font-serif text-4xl font-bold text-navy mb-2">{selectedState.name}</h2>
              <div className="inline-flex items-center gap-2 bg-amber/10 text-amber font-bold px-3 py-1 rounded-lg text-sm w-fit mb-8">
                {selectedState.ev} Electoral Votes
              </div>

              <div className="space-y-6 flex-1">
                <div className="border-l-2 border-blue-500 pl-4">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Registration Deadline</h3>
                  <p className="flex items-center gap-2 text-navy font-medium"><Calendar size={16}/> {selectedState.deadline}</p>
                </div>

                <div className="border-l-2 border-red-500 pl-4">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Political Lean</h3>
                  <p className="text-navy font-medium">
                    {selectedState.lean < 0 ? "Democratic Lean" : selectedState.lean > 0 ? "Republican Lean" : "Battleground Swing State"}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 mt-6 border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Info size={16}/> Fun Fact</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{selectedState.fact}</p>
                </div>
              </div>

              <button 
                onClick={handleAskChatbot}
                className="w-full bg-navy text-white font-bold py-4 rounded-xl mt-8 hover:bg-navy/90 transition-colors shadow-md"
              >
                Ask CivicBot about {selectedState.name}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 h-full flex flex-col items-center justify-center p-8 text-center text-gray-400"
            >
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <p>Select any state on the map to view detailed electoral information.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
