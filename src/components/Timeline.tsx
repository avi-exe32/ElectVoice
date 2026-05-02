"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Calendar, Info } from "lucide-react";
import clsx from "clsx";

interface TimelineEvent {
  id: string;
  title: string;
  dateRange: string;
  description: string;
  fact: string;
  phase: "pre-election" | "primary" | "general" | "post-election";
}

const timelineData: TimelineEvent[] = [
  {
    id: "filing",
    title: "Candidate Filing",
    dateRange: "Spring - Summer (Year prior)",
    description: "Candidates formally announce their intention to run and file necessary paperwork with the Federal Election Commission (FEC).",
    fact: "Anyone can run for president if they are a natural-born US citizen, at least 35 years old, and have been a resident for 14 years.",
    phase: "pre-election",
  },
  {
    id: "primaries",
    title: "Primaries & Caucuses",
    dateRange: "January - June",
    description: "States hold elections (primaries) or local meetings (caucuses) to determine the preferred nominee for each political party.",
    fact: "Iowa traditionally holds the first caucus, and New Hampshire holds the first primary.",
    phase: "primary",
  },
  {
    id: "conventions",
    title: "National Conventions",
    dateRange: "July - August",
    description: "Political parties officially nominate their presidential and vice-presidential candidates, and adopt their party platform.",
    fact: "Conventions are also massive media events designed to energize the party base.",
    phase: "primary",
  },
  {
    id: "campaign",
    title: "General Election Campaign",
    dateRange: "August - November",
    description: "The nominees campaign nationwide, participate in presidential debates, and try to win over undecided voters.",
    fact: "Presidential debates are run by the Commission on Presidential Debates, a nonpartisan organization.",
    phase: "general",
  },
  {
    id: "election-day",
    title: "Election Day",
    dateRange: "First Tuesday after Nov 1",
    description: "Citizens cast their ballots. While the popular vote is counted, it actually determines which electors will represent the state in the Electoral College.",
    fact: "Election Day was set in 1845 to allow farmers to travel, vote, and return without interfering with the harvest or Sunday worship.",
    phase: "general",
  },
  {
    id: "electoral-college",
    title: "Electoral College Vote",
    dateRange: "Mid-December",
    description: "Electors meet in their respective states to cast the official votes for president and vice president.",
    fact: "It takes 270 electoral votes out of 538 to win the presidency.",
    phase: "post-election",
  },
  {
    id: "certification",
    title: "Congress Certifies Vote",
    dateRange: "January 6",
    description: "A joint session of Congress convenes to count the electoral certificates and officially declare the winner.",
    fact: "The sitting Vice President presides over this session as President of the Senate.",
    phase: "post-election",
  },
  {
    id: "inauguration",
    title: "Inauguration Day",
    dateRange: "January 20",
    description: "The president-elect and vice president-elect take the oath of office and begin their four-year term.",
    fact: "The 20th Amendment changed Inauguration Day from March 4 to January 20 to reduce the 'lame-duck' period.",
    phase: "post-election",
  },
];

export default function Timeline() {
  const [expandedId, setExpandedId] = useState<string | null>("election-day");

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "pre-election": return "bg-gray-400";
      case "primary": return "bg-blue-500";
      case "general": return "bg-amber";
      case "post-election": return "bg-green-600";
      default: return "bg-gray-400";
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4">
      <div className="relative border-l-4 border-gray-200 ml-4 md:ml-0">
        {timelineData.map((event, index) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            key={event.id} 
            className="mb-10 ml-8 md:ml-12 relative group"
          >
            {/* Timeline Dot */}
            <div className={clsx(
              "absolute w-6 h-6 rounded-full -left-[43px] md:-left-[59px] top-1 border-4 border-white shadow-sm transition-transform group-hover:scale-125",
              getPhaseColor(event.phase)
            )}></div>

            <button 
              onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
              className="w-full text-left bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
            >
              <div className={clsx(
                "absolute top-0 left-0 w-1 h-full",
                getPhaseColor(event.phase)
              )}></div>

              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 font-medium">
                    <Calendar size={14} />
                    {event.dateRange}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy">{event.title}</h3>
                </div>
                <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0", expandedId === event.id ? "bg-navy text-white" : "bg-gray-100 text-gray-500")}>
                  <motion.div animate={{ rotate: expandedId === event.id ? 180 : 0 }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                </div>
              </div>

              <motion.div 
                initial={false}
                animate={{ height: expandedId === event.id ? "auto" : 0, opacity: expandedId === event.id ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed">{event.description}</p>
                  <div className="mt-4 bg-amber/10 border border-amber/20 rounded-lg p-4 flex gap-3">
                    <Info className="text-amber shrink-0 mt-0.5" size={20} />
                    <p className="text-sm text-gray-800"><strong>Fun Fact:</strong> {event.fact}</p>
                  </div>
                </div>
              </motion.div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
