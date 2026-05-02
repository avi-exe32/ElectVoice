"use client";

import { useState } from "react";
import { Search, Book } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GlossaryTerm {
  term: string;
  definition: string;
}

const GLOSSARY_TERMS: GlossaryTerm[] = [
  { term: "Ballot", definition: "A process of voting, in writing and typically in secret." },
  { term: "Caucus", definition: "A meeting of supporters or members of a specific political party or movement." },
  { term: "Delegate", definition: "A person sent or authorized to represent others, in particular an elected representative sent to a conference." },
  { term: "Electoral College", definition: "A body of people representing the states of the US, who formally cast votes for the election of the president and vice president." },
  { term: "Gerrymandering", definition: "Manipulate the boundaries of (an electoral constituency) so as to favor one party or class." },
  { term: "Incumbent", definition: "The current holder of a political office." },
  { term: "Plurality", definition: "The number of votes cast for a candidate who receives more than any other but does not receive an absolute majority." },
  { term: "Primary", definition: "A preliminary election to appoint delegates to a party conference or to select the candidates for a principal, especially presidential, election." },
  { term: "Runoff", definition: "A further election or race after a tie or inconclusive result in an earlier one." },
  { term: "Swing State", definition: "A US state where the two major political parties have similar levels of support among voters, viewed as important in determining the overall result of a presidential election." }
];

export default function GlossarySearch() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTerms = GLOSSARY_TERMS.filter(item => 
    item.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="relative mb-10">
        <input 
          type="text" 
          placeholder="Search for a term (e.g. Caucus, Ballot)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-5 pl-14 text-lg border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-amber focus:ring-4 focus:ring-amber/20 transition-all shadow-sm text-gray-800"
        />
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredTerms.map((item, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={item.term}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-amber/10 rounded-lg text-amber">
                  <Book size={20} />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy group-hover:text-amber transition-colors">{item.term}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{item.definition}</p>
            </motion.div>
          ))}
          {filteredTerms.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full text-center py-12 text-gray-500"
            >
              No terms found matching "{searchTerm}".
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
