"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2, Sparkles, ChevronDown } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INIT: Message = {
  role: "assistant",
  content: "Hi! I'm Tabasum AI 👋\nAsk me anything about Tabasum's experience, projects, or tech stack.",
};

const SUGGESTIONS = ["Who is Tabasum?", "Her best project?", "sudo hire tabasum"];

export default function FloatingAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INIT]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [pulse, setPulse] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Stop pulsing after first open
  const handleOpen = () => { setOpen(true); setPulse(false); };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const send = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput("");
    const userMsg: Message = { role: "user", content: msg };
    setMessages(p => [...p, userMsg]);
    setLoading(true);
    try {
      const res = await fetch("/api/terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, history: messages.slice(-6) }),
      });
      const data = await res.json();
      setMessages(p => [...p, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(p => [...p, { role: "assistant", content: "Connection issue — try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9000] flex flex-col items-end gap-3">
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25 }}
            className="w-[320px] sm:w-[360px] rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(59,130,246,0.35)",
              boxShadow: "0 0 40px rgba(59,130,246,0.2), 0 20px 60px rgba(0,0,0,0.5)",
              background: "rgba(5,8,20,0.95)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5"
              style={{ background: "rgba(59,130,246,0.08)" }}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Tabasum AI</div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs font-mono text-green-400">online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-slate-500 hover:text-white transition-colors p-1">
                <X size={15} />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="overflow-y-auto p-4 space-y-3 terminal-scroll" style={{ height: 280 }}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-xl text-xs font-mono leading-relaxed ${
                      msg.role === "user"
                        ? "bg-blue-600/70 text-white"
                        : "text-slate-300"
                    }`}
                    style={msg.role === "assistant" ? {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    } : {}}
                  >
                    <pre className="whitespace-pre-wrap font-mono text-xs">{msg.content}</pre>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-3 py-2 rounded-xl text-xs text-blue-400 flex items-center gap-2"
                    style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)" }}>
                    <Loader2 size={11} className="animate-spin" />
                    <span className="font-mono">thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => send(s)}
                    className="text-xs font-mono px-2 py-1 rounded-lg border border-blue-500/20 text-blue-400/70 hover:border-blue-500/50 hover:text-blue-300 transition-all">
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 border-t border-white/5">
              <span className="text-green-400 font-mono text-sm">$</span>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-xs font-mono text-white outline-none placeholder:text-slate-600"
                disabled={loading}
              />
              <button
                onClick={() => send()}
                disabled={loading || !input.trim()}
                className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/40 disabled:opacity-30 transition-all"
              >
                <Send size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={open ? () => setOpen(false) : handleOpen}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center text-white"
        style={{
          background: "linear-gradient(135deg, #3B82F6, #06B6D4)",
          boxShadow: "0 0 30px rgba(59,130,246,0.5), 0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        {/* Pulse ring when closed */}
        {!open && pulse && (
          <span className="absolute inset-0 rounded-2xl animate-ping"
            style={{ background: "rgba(59,130,246,0.3)" }} />
        )}
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <ChevronDown size={22} />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Sparkles size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Tooltip */}
      {!open && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute right-16 bottom-3 pointer-events-none"
        >
          <div className="glass px-3 py-1.5 rounded-lg text-xs font-mono text-blue-300 whitespace-nowrap"
            style={{ border: "1px solid rgba(59,130,246,0.3)" }}>
            Ask Tabasum AI ✨
          </div>
        </motion.div>
      )}
    </div>
  );
}
