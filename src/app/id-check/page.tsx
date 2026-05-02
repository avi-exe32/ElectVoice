"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, UploadCloud, CheckCircle, XCircle, ShieldAlert, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

export default function IdAnalyzerPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError("Please select an image file (JPEG, PNG).");
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      // Convert file to Base64
      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      reader.onload = async () => {
        const base64Data = reader.result as string;

        try {
          const res = await fetch("/api/id-check", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              imageBase64: base64Data,
              mimeType: selectedFile.type
            })
          });

          if (!res.ok) throw new Error("Failed to process image");

          const data = await res.json();
          setResult(data.result);
        } catch (err: any) {
          setError(err.message || "An error occurred during analysis.");
        } finally {
          setLoading(false);
        }
      };
      reader.onerror = () => {
        setError("Failed to read the file.");
        setLoading(false);
      };

    } catch (err) {
      console.error(err);
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-12 px-6 text-center relative z-10 shadow-md">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0 flex items-center justify-center gap-4">
          <ShieldAlert size={40} className="text-amber" /> ID Eligibility Analyzer
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-4">
          Upload a photo of an ID to verify if the holder is eligible to vote based on age and state.
        </p>
        <div className="bg-amber/10 border border-amber/30 text-amber-200 p-3 rounded-lg max-w-xl mx-auto text-sm font-medium">
          Note: This is a simulated educational tool powered by AI Vision. Do not upload real sensitive personal data. Use dummy or sample IDs.
        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto mt-12 px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Upload Column */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center">
          <h2 className="font-bold text-xl text-navy mb-6 w-full">Upload Sample ID</h2>
          
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef}
            onChange={handleFileSelect}
          />

          {!previewUrl ? (
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full aspect-[4/3] border-4 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50 hover:border-amber hover:text-amber transition-colors group"
            >
              <UploadCloud size={48} className="mb-4 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-lg">Click to Upload Image</span>
              <span className="text-sm mt-2">JPEG, PNG only</span>
            </button>
          ) : (
            <div className="w-full relative rounded-2xl overflow-hidden border-2 border-gray-200 aspect-[4/3] bg-gray-100 flex items-center justify-center">
              <img src={previewUrl} alt="ID Preview" className="max-w-full max-h-full object-contain" />
              <button 
                onClick={handleReset}
                className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <XCircle size={24} />
              </button>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!selectedFile || loading}
            className="w-full mt-8 bg-amber text-navy py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-400 disabled:opacity-50 disabled:hover:bg-amber transition-colors"
          >
            {loading ? (
              <><div className="w-5 h-5 border-2 border-navy border-t-transparent rounded-full animate-spin"></div> Analyzing with AI...</>
            ) : (
              <><ImageIcon size={20} /> Analyze Eligibility</>
            )}
          </button>
          
          {error && (
            <div className="w-full mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-200">
              {error}
            </div>
          )}
        </div>

        {/* Results Column */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative min-h-[400px]">
          <h2 className="font-bold text-xl text-navy mb-6 w-full">Analysis Results</h2>
          
          {!result && !loading && (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center pt-16">
               <ShieldAlert size={64} className="mb-4 opacity-20" />
               <p className="font-medium">Upload an image and click analyze to see the AI verification results here.</p>
             </div>
          )}

          {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-navy p-8 text-center pt-16">
              <div className="w-16 h-16 border-4 border-amber border-t-transparent rounded-full animate-spin mb-6"></div>
              <p className="font-bold text-xl">Scanning document...</p>
              <p className="text-gray-500 mt-2">Checking age, state, and validity.</p>
            </div>
          )}

          <AnimatePresence>
            {result && !loading && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="w-full"
              >
                <div className={clsx(
                  "p-6 rounded-2xl border-2 flex items-center gap-4 mb-8",
                  result.isEligibleToVote ? "bg-green-50 border-green-500 text-green-800" : "bg-red-50 border-red-500 text-red-800"
                )}>
                  {result.isEligibleToVote ? <CheckCircle size={40} className="text-green-500 shrink-0" /> : <XCircle size={40} className="text-red-500 shrink-0" />}
                  <div>
                    <h3 className="font-black text-2xl uppercase tracking-wide">
                      {result.isEligibleToVote ? "Eligible" : "Ineligible"}
                    </h3>
                    <p className="text-sm font-medium opacity-90 mt-1">{result.reason}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Document Type</span>
                    <span className="font-bold text-navy">{result.idType}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">State/Region</span>
                    <span className="font-bold text-navy">{result.state}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Date of Birth</span>
                    <span className="font-bold text-navy">{result.dob}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Calculated Age</span>
                    <span className={clsx("font-bold text-lg", result.age >= 18 ? "text-green-600" : "text-red-600")}>{result.age} years</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}
