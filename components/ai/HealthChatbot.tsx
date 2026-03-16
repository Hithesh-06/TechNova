"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import { MessageSquare, X, Send, Heart, BrainCircuit } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
}

const botResponses: Record<string, string[]> = {
  stress: [
    "I understand you're feeling stressed. Try taking 5 deep breaths: inhale for 4 seconds, hold for 4, exhale for 6.",
    "Stress is common. Would you like a 2-minute quick meditation guide?",
    "Remember to take short breaks every 90 minutes. It significantly reduces cortisol levels."
  ],
  sleep: [
    "Having trouble sleeping? Try avoiding screens 1 hour before bed.",
    "A consistent sleep schedule helps regulate your circadian rhythm.",
    "Avoid caffeine after 3 PM for better sleep quality."
  ],
  diet: [
    "Eating regular, balanced meals helps maintain steady energy levels.",
    "Staying hydrated is crucial. Aim for at least 8 glasses of water a day.",
    "Including more Omega-3s in your diet can support brain health."
  ],
  work: [
    "It's important to set boundaries between work and rest.",
    "If you're feeling overwhelmed, try the Pomodoro technique: 25 mins work, 5 mins break.",
    "Don't hesitate to speak to your manager if your workload feels unmanageable."
  ],
  default: [
    "I'm here to support your wellness. How are you feeling today?",
    "That's interesting. Tell me more about how that affects your daily routine.",
    "Remember, small consistent healthy habits make a big difference over time.",
    "Would you like to try our quick AI Health Scanner for a more personalized assessment?"
  ]
};

function getBotResponse(input: string): string {
  const lowerInput = input.toLowerCase();
  
  if (lowerInput.includes("stress") || lowerInput.includes("anxious") || lowerInput.includes("worry")) {
    const responses = botResponses.stress;
    return responses[Math.floor(Math.random() * responses.length)];
  }
  if (lowerInput.includes("sleep") || lowerInput.includes("tired") || lowerInput.includes("fatigue")) {
    const responses = botResponses.sleep;
    return responses[Math.floor(Math.random() * responses.length)];
  }
  if (lowerInput.includes("diet") || lowerInput.includes("food") || lowerInput.includes("eat")) {
    const responses = botResponses.diet;
    return responses[Math.floor(Math.random() * responses.length)];
  }
  if (lowerInput.includes("work") || lowerInput.includes("job") || lowerInput.includes("boss")) {
    const responses = botResponses.work;
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  const responses = botResponses.default;
  return responses[Math.floor(Math.random() * responses.length)];
}

export default function HealthChatbot() {
  const { t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "bot", content: t.chatbot.greeting }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: getBotResponse(userMsg.content)
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-brand shadow-glow flex items-center justify-center text-white z-40 hover:scale-110 transition-transform btn-primary"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] glass-strong flex flex-col overflow-hidden z-50 shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <BrainCircuit className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-bold text-white">{t.chatbot.title}</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.role === "user"
                        ? "bg-blue-500 text-white rounded-tr-sm"
                        : "glass text-gray-200 rounded-tl-sm"
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="glass p-3 rounded-2xl rounded-tl-sm flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.chatbot.placeholder}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="btn-primary !p-2 rounded-xl flex items-center justify-center disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
