import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, Terminal } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export default function Chatbot({ isOpen, onClose, onOpen }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      text: "Hello! I am Abhay's **AI Portfolio Assistant**. I am powered by Gemini to answer any questions you have regarding his skills, projects, manual or automation QA expertise, or general professional background.\n\nWhat can I demonstrate for you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedChips = [
    "Tell me about Abhay's Automation skills",
    "How did he speed up tests by 4x?",
    "What was the RedBus project challenge?",
    "Does Abhay do API Testing?",
    "Contact Abhay"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: ChatMessage = { role: "user", text: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      // Package conversation history up to last 10 messages to save token limits
      const chatHistory = messages.map((m) => ({
        role: m.role,
        text: m.text,
      })).slice(-10);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [...prev, { role: "model", text: data.reply }]);
      } else {
        setError(data.error || "Failed to communicate with AI.");
      }
    } catch (err: any) {
      console.error(err);
      setError("Network error. Make sure your portfolio server is active.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Trigger Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            onClick={onOpen}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-brand-blue to-brand-purple text-white shadow-xl hover:shadow-indigo-500/30 flex items-center justify-center cursor-pointer transform hover:scale-105 transition-all group"
          >
            <Bot size={24} className="group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-indigo-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Glassmorphic Assistant Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 w-full max-w-[420px] h-[550px] rounded-2xl glass-card overflow-hidden shadow-2xl flex flex-col border border-white/10"
          >
            
            {/* Header bar */}
            <div className="px-5 py-4.5 bg-slate-950 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white text-sm">
                  <Terminal size={16} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-white flex items-center gap-1.5 leading-none">
                    Abhay S. Toriya
                    <span className="inline-flex items-center px-1 py-0.5 rounded-full text-[8px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      AI CHATBOT
                    </span>
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Ask me any QA question
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Workspace scroll section */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/20">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-2 text-left ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                    msg.role === "user"
                      ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
                      : "bg-slate-900 border-white/5 text-slate-300"
                  }`}>
                    {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>

                  <div className={`max-w-[78%] p-3 rounded-2xl text-xs sm:text-sm font-normal leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-brand-purple text-white rounded-tr-none"
                      : "bg-slate-900 border border-white/5 text-slate-200 rounded-tl-none markdown-body"
                  }`}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </div>
              ))}

              {/* Server typing status */}
              {loading && (
                <div className="flex gap-2 text-left">
                  <div className="w-7 h-7 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-slate-400 animate-spin" />
                  </div>
                  <div className="p-3 bg-slate-900 border border-white/5 text-slate-400 rounded-2xl rounded-tl-none font-mono text-[10px] flex items-center gap-1.5 shadow-sm">
                    <span>Compiling assertion logs</span>
                    <span className="flex gap-1">
                      <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce duration-1000"></span>
                      <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce duration-1000 delay-150"></span>
                      <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce duration-1000 delay-300"></span>
                    </span>
                  </div>
                </div>
              )}

              {/* Error prompt */}
              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs text-left font-mono">
                  ERROR: {error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips Bar */}
            <div className="px-3.5 py-2 border-t border-white/5 bg-slate-950 flex items-center gap-1.5 overflow-x-auto select-none no-scrollbar">
              {suggestedChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSend(chip)}
                  className="px-2.5 py-1 text-[10px] font-medium font-sans rounded-full bg-white/5 border border-white/5 text-slate-300 hover:text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/20 shrink-0 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Action Bar */}
            <div className="p-3.5 bg-slate-950 border-t border-white/5 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
                placeholder="Ask Abhay's AI about Cucumber BDD..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-white/5 text-xs sm:text-sm text-white focus:outline-none focus:border-indigo-500/30"
              />
              <button
                onClick={() => handleSend(input)}
                disabled={loading || !input.trim()}
                className="w-8.5 h-8.5 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-purple flex items-center justify-center text-white shadow shadow-indigo-500/10 hover:shadow-indigo-500/30 cursor-pointer disabled:opacity-40 disabled:pointer-events-none transform active:scale-95 transition-all"
              >
                <Send size={13} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
