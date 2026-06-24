"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Send, Loader2, X, Minimize2, Maximize2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  fallback?: boolean;
}

const QUICK_COMMANDS = [
  "Who is Tabasum?",
  "Tell me about her projects",
  "Explain her Kubernetes experience",
  "sudo hire tabasum",
  "kubectl get engineer",
  "terraform apply",
];

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content: `agent@tabasum-cloud:~$ ./ask_me_anything.sh

Welcome to Tabasum AI — your DevOps briefing assistant.

I can tell you about:
  • Tabasum's experience and projects
  • Technical concepts (K8s, Terraform, GitOps, ArgoCD...)
  • Contact and hiring information

Try: "Who is Tabasum?" or "kubectl get engineer"`,
};

export default function TerminalSection() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;

    setInput("");
    const userMsg: Message = { role: "user", content: msg };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages
        .filter(m => m.role !== "assistant" || messages.indexOf(m) !== 0)
        .slice(-8)
        .map(m => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, history }),
      });

      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setMessages(prev => [...prev, {
        role: "assistant",
        content: data.reply,
        fallback: data.fallback,
      }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "[ERROR] Connection to LLM failed. Falling back to cached local data...\n\nI can still answer! Try: 'Who is Tabasum?' or 'Tell me about her projects'",
        fallback: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="terminal" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// AI DEVOPS ASSISTANT</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Tabasum <span className="gradient-text">AI</span>
          </h2>
          <p className="text-slate-400">Powered by the same curiosity that built a DevOps AI Agent with Ollama</p>
        </motion.div>

        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden glow-blue"
          style={{ border: "1px solid rgba(59,130,246,0.3)" }}
        >
          {/* Title bar */}
          <div className="flex items-center gap-3 px-4 py-3 bg-slate-900/90 border-b border-white/5">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" onClick={() => setMessages([INITIAL_MESSAGE])} />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer" onClick={() => setMinimized(!minimized)} />
              <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 cursor-pointer" />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Terminal size={13} className="text-blue-400" />
              <span className="text-xs font-mono text-slate-400">agent@tabasum-cloud — bash — 80×24</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {!minimized && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-green-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  ONLINE
                </div>
              )}
            </div>
          </div>

          <AnimatePresence>
            {!minimized && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
              >
                {/* Messages */}
                <div
                  ref={scrollRef}
                  className="terminal-scroll overflow-y-auto bg-slate-950/90 p-5 space-y-4"
                  style={{ height: 400 }}
                >
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`font-mono text-sm ${msg.role === "user" ? "text-cyan-300" : "text-slate-300"}`}
                    >
                      {msg.role === "user" ? (
                        <div>
                          <span className="text-green-400">tabasum@visitor:~$ </span>
                          <span className="text-white">{msg.content}</span>
                        </div>
                      ) : (
                        <div className="pl-4 border-l border-blue-500/30">
                          {msg.fallback && (
                            <div className="text-yellow-500 text-xs mb-1">⚠ [FALLBACK MODE]</div>
                          )}
                          <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed font-mono text-sm">
                            {msg.content}
                          </pre>
                        </div>
                      )}
                    </motion.div>
                  ))}
                  
                  {loading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-blue-400 font-mono text-sm pl-4 border-l border-blue-500/30"
                    >
                      <Loader2 size={14} className="animate-spin" />
                      <span className="typing-cursor">Processing query</span>
                    </motion.div>
                  )}
                </div>

                {/* Quick commands */}
                <div className="bg-slate-900/80 px-5 py-3 border-t border-white/5">
                  <div className="text-xs font-mono text-slate-600 mb-2">Quick commands:</div>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_COMMANDS.map(cmd => (
                      <button
                        key={cmd}
                        onClick={() => send(cmd)}
                        className="text-xs font-mono px-2 py-1 rounded border border-blue-500/20 text-blue-400/70 hover:border-blue-500/60 hover:text-blue-300 transition-all"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input */}
                <div className="bg-slate-950/90 px-5 py-4 border-t border-white/5 flex items-center gap-3">
                  <span className="text-green-400 font-mono text-sm flex-shrink-0">$</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && send()}
                    placeholder="Ask me anything about Tabasum..."
                    className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder:text-slate-600"
                    disabled={loading}
                  />
                  <button
                    onClick={() => send()}
                    disabled={loading || !input.trim()}
                    className="flex-shrink-0 p-2 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/40 disabled:opacity-40 transition-all"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
