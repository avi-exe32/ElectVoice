"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Newspaper, RefreshCw, ShieldAlert, ShieldCheck, Shield } from "lucide-react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import clsx from "clsx";

interface NewsItem {
  headline: string;
  source: string;
  summary: string;
  neutralityScore: number;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/news");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setNews(data.news || []);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const getNeutralityBadge = (score: number) => {
    if (score >= 8) return { color: "bg-green-100 text-green-800 border-green-200", icon: <ShieldCheck size={14} />, text: "Neutral" };
    if (score >= 5) return { color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: <Shield size={14} />, text: "Slightly Partisan" };
    return { color: "bg-red-100 text-red-800 border-red-200", icon: <ShieldAlert size={14} />, text: "Strongly Partisan" };
  };

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Election News</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">
          Latest headlines fetched via Google Search and summarized by AI, complete with a partisan language detector.
        </p>
        <button 
          onClick={fetchNews} disabled={loading}
          className="bg-amber text-navy px-6 py-2 rounded-full font-bold inline-flex items-center gap-2 hover:bg-yellow-400 disabled:opacity-50 transition-colors"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          {loading ? "Scanning the web..." : "Refresh News"}
        </button>
      </div>

      <div className="w-full max-w-4xl mx-auto mt-12 px-4 space-y-6">
        {loading && (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse flex flex-col gap-4">
                <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
                <div className="h-8 bg-gray-200 w-3/4 rounded"></div>
                <div className="h-16 bg-gray-200 w-full rounded"></div>
              </div>
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 text-red-800 p-6 rounded-2xl text-center border border-red-200">
            Failed to fetch live news. The Google Search Grounding API might not be enabled on your account, or the quota was exceeded.
          </div>
        )}

        {!loading && !error && news.map((item, idx) => {
          const badge = getNeutralityBadge(item.neutralityScore);
          return (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-wider">
                  <Newspaper size={16} className="text-amber" />
                  {item.source}
                </div>
                <div className={clsx("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border", badge.color)}>
                  {badge.icon} {badge.text} ({item.neutralityScore}/10)
                </div>
              </div>
              
              <h2 className="font-serif text-2xl font-bold text-navy mb-4 leading-snug">{item.headline}</h2>
              <p className="text-gray-700 leading-relaxed">{item.summary}</p>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
