"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Copy, Check, Mic, Volume2, VolumeX } from "lucide-react";
import clsx from "clsx";

interface Message {
  id: string;
  role: "user" | "model";
  content: string;
}

const STARTER_QUESTIONS = [
  "How does the Electoral College work?",
  "What is a primary election?",
  "How do I register to vote?",
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{
    id: "welcome",
    role: "model",
    content: "Hi! I'm CivicBot. Ask me anything about how elections work."
  }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  // Voice state
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const messagesToSend = [...messages, userMessage].filter(m => m.id !== "welcome");
      
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesToSend })
      });

      if (!response.ok) throw new Error("Network response was not ok");
      if (!response.body) throw new Error("No response body");

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      const modelMessageId = (Date.now() + 1).toString();
      let fullResponse = "";
      
      setMessages(prev => [...prev, { id: modelMessageId, role: "model", content: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        fullResponse += chunk;
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg.id === modelMessageId) {
            lastMsg.content += chunk;
          }
          return newMessages;
        });
      }

      // Read aloud if voice is enabled
      if (voiceEnabled && window.speechSynthesis) {
        speakResponse(fullResponse);
      }

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: "model", content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const startListening = () => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
      window.speechSynthesis.cancel(); // Stop any current speech
      setIsSpeaking(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map(result => result.transcript)
        .join('');
      setInput(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const speakResponse = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 p-4 bg-amber text-navy rounded-full shadow-xl hover:bg-yellow-400 hover:scale-105 transition-all z-50 flex items-center gap-2 font-bold"
          >
            <MessageCircle size={24} />
            <span className="hidden md:inline">Ask CivicBot</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 w-[350px] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-200"
          >
            {/* Header */}
            <div className="bg-navy text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot size={24} className="text-amber" />
                <span className="font-serif font-bold text-xl">CivicBot</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => {
                    setVoiceEnabled(!voiceEnabled);
                    if (voiceEnabled) stopSpeaking();
                  }}
                  className={clsx("transition-colors", voiceEnabled ? "text-amber" : "text-gray-400 hover:text-white")}
                  title={voiceEnabled ? "Voice Output Enabled" : "Voice Output Disabled"}
                >
                  {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                </button>
                <button onClick={() => { setIsOpen(false); stopSpeaking(); }} className="text-gray-300 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Speaking animation */}
            {isSpeaking && (
              <div className="bg-navy/5 text-navy py-2 px-4 flex items-center justify-between border-b border-gray-100">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <div className="flex items-center gap-1 h-4">
                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 bg-amber rounded-full" />
                    <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-1 bg-amber rounded-full" />
                    <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-1 bg-amber rounded-full" />
                  </div>
                  Reading response...
                </div>
                <button onClick={stopSpeaking} className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded">Stop</button>
              </div>
            )}

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 flex flex-col gap-4">
              {messages.map((msg) => (
                <div key={msg.id} className={clsx("flex gap-2 max-w-[85%]", msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto")}>
                  <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center shrink-0", msg.role === "user" ? "bg-navy text-white" : "bg-amber text-navy")}>
                    {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className="group relative">
                    <div className={clsx("p-3 rounded-2xl text-sm", msg.role === "user" ? "bg-navy text-white rounded-tr-sm" : "bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm")}>
                      {msg.content || <span className="animate-pulse">...</span>}
                    </div>
                    {msg.role === "model" && msg.content && (
                      <button 
                        onClick={() => copyToClipboard(msg.content, msg.id)}
                        className="absolute -right-8 top-2 text-gray-400 hover:text-navy opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedId === msg.id ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-2 max-w-[85%] mr-auto">
                  <div className="w-8 h-8 rounded-full bg-amber text-navy flex items-center justify-center shrink-0">
                    <Bot size={16} />
                  </div>
                  <div className="p-3 rounded-2xl bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm flex gap-1 items-center h-11">
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                    <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-gray-400 rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200 relative">
              {isListening && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-navy text-white px-4 py-2 rounded-full text-xs font-bold animate-pulse shadow-lg flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Listening...
                </div>
              )}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {STARTER_QUESTIONS.map((q, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleSend(q)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                className="flex gap-2 relative"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-gray-100 rounded-full pl-4 pr-20 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber/50 text-gray-800"
                  disabled={isLoading}
                />
                <button 
                  type="button"
                  onClick={startListening}
                  className={clsx(
                    "absolute right-12 top-1.5 bottom-1.5 w-9 rounded-full flex items-center justify-center transition-colors",
                    isListening ? "bg-red-100 text-red-600" : "text-gray-400 hover:text-navy hover:bg-gray-200"
                  )}
                >
                  <Mic size={16} />
                </button>
                <button 
                  type="submit" 
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 top-1.5 bottom-1.5 w-9 bg-navy text-white rounded-full flex items-center justify-center hover:bg-navy/90 disabled:opacity-50 transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
