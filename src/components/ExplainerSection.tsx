"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronDown } from "lucide-react";
import clsx from "clsx";

interface ExplainerSectionProps {
  title: string;
  icon: React.ReactNode;
  content: string;
  moreInfo: string;
  chatbotPrompt: string;
}

export default function ExplainerSection({ title, icon, content, moreInfo, chatbotPrompt }: ExplainerSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // We can't actually open the chatbot directly from here without a global state manager
  // but for the sake of this prototype, we'll simulate the user copying the prompt 
  // or you could implement a context to open the chatbot.
  const handleAskChatbot = () => {
    navigator.clipboard.writeText(chatbotPrompt);
    alert(`Copied to clipboard: "${chatbotPrompt}"\n\nOpen the CivicBot in the bottom right and paste to ask!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
      <div className="p-8">
        <div className="flex items-start gap-6">
          <div className="p-4 bg-amber/10 text-amber rounded-full shrink-0">
            {icon}
          </div>
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy mb-4">{title}</h2>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              {content}
            </p>
            
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-navy font-semibold hover:text-amber transition-colors"
            >
              {isExpanded ? "Show Less" : "Learn More"}
              <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
                <ChevronDown size={20} />
              </motion.div>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-6 mt-6 border-t border-gray-100 ml-0 md:ml-[88px]">
                <div className="bg-gray-50 rounded-xl p-6 text-gray-700 leading-relaxed">
                  {moreInfo}
                </div>
                
                <button 
                  onClick={handleAskChatbot}
                  className="mt-6 flex items-center gap-2 bg-navy text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-navy/90 transition-colors"
                >
                  <MessageCircle size={16} />
                  Ask CivicBot about this
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
