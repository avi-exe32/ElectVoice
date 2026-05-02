"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, CalendarDays, MapPin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [selectedState, setSelectedState] = useState("");

  return (
    <main className="min-h-screen flex flex-col items-center bg-gray-50 pb-20">
      <div className="w-full bg-navy text-white py-16 px-6 text-center relative mb-12">
        <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 mt-8 md:mt-0">Register to Vote</h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Your vote is your voice. Make sure you're registered and ready for the next election.
        </p>
      </div>
      
      <div className="w-full max-w-4xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Registration Info */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <h2 className="font-serif text-2xl font-bold text-navy mb-6">How to Register</h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0 h-fit">
                <ExternalLink size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">1. Register Online</h3>
                <p className="text-gray-600 mb-3">Most states allow you to register to vote online. It takes about 5 minutes.</p>
                <a 
                  href="https://vote.gov" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-amber text-navy font-bold px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Go to Vote.gov <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl shrink-0 h-fit">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">2. Register by Mail</h3>
                <p className="text-gray-600">You can download the National Mail Voter Registration Form, fill it out, and mail it to your local election office.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl shrink-0 h-fit">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">3. Register in Person</h3>
                <p className="text-gray-600">Register at your local or state election office, or at your local Department of Motor Vehicles (DMV).</p>
              </div>
            </div>
          </div>
        </div>

        {/* State Deadlines Checker (Simulated) */}
        <div className="bg-navy p-8 rounded-2xl shadow-sm text-white">
          <h2 className="font-serif text-2xl font-bold text-amber mb-2">Check Deadlines</h2>
          <p className="text-gray-300 mb-6">Every state has different registration deadlines. Check yours below.</p>
          
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2 text-gray-200">Select your state:</label>
            <select 
              className="w-full bg-white/10 border border-white/20 text-white rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
            >
              <option value="" className="text-gray-900">Choose a state...</option>
              <option value="CA" className="text-gray-900">California</option>
              <option value="NY" className="text-gray-900">New York</option>
              <option value="TX" className="text-gray-900">Texas</option>
              <option value="FL" className="text-gray-900">Florida</option>
              <option value="PA" className="text-gray-900">Pennsylvania</option>
            </select>
          </div>

          {selectedState && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 border border-white/20 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4 text-amber font-bold text-lg">
                <CalendarDays size={20} />
                General Election Deadlines
              </div>
              <ul className="space-y-3 text-sm text-gray-200">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Online:</span>
                  <span className="font-semibold text-white">15 days before Election Day</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>By Mail:</span>
                  <span className="font-semibold text-white">Postmarked 15 days before</span>
                </li>
                <li className="flex justify-between">
                  <span>In Person:</span>
                  <span className="font-semibold text-white">Up to Election Day</span>
                </li>
              </ul>
              <p className="text-xs text-gray-400 mt-4 italic">
                * Note: This is an estimated simulation. Always check with your local election officials for exact dates.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
