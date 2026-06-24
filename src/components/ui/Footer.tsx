"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, ArrowUp, Activity } from "lucide-react";

export default function Footer() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const u = () => setTime(new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false }));
    u(); const i = setInterval(u, 1000); return () => clearInterval(i);
  }, []);

  return (
    <footer className="relative py-12" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--primary), transparent)", opacity: 0.4 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-xl font-mono font-bold mb-2">
              <span className="gradient-text-blue">TK</span>
              <span style={{ color: "var(--text-muted)" }}>://cloud</span>
            </div>
            <p className="text-xs font-mono leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Platform engineering excellence.<br />
              Building infrastructure that powers scale.
            </p>
          </div>

          <div className="text-center">
            <div className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>Links</div>
            <div className="space-y-1">
              {["#home","#experience","#projects","#terminal","#contact"].map(href => (
                <div key={href}>
                  <a href={href} className="text-xs font-mono transition-colors"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={e => (e.target as HTMLElement).style.color = "var(--primary)"}
                    onMouseLeave={e => (e.target as HTMLElement).style.color = "var(--text-muted)"}>
                    {href}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="sm:text-right">
            <div className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "var(--text-muted)" }}>Status</div>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="flex items-center gap-2 sm:justify-end">
                <Activity size={10} className="text-green-400" />
                <span style={{ color: "var(--text-muted)" }}>AI: <span className="text-green-400">ONLINE</span></span>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span style={{ color: "var(--text-muted)" }}>IST: <span style={{ color: "var(--primary)" }}>{time}</span></span>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span style={{ color: "var(--text-muted)" }}>v4.0 · <span style={{ color: "var(--secondary)" }}>stable</span></span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid var(--border)" }}>
          <div className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
            © 2025 Tabasum Khan · Built with Next.js
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Tabbukhan" target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--text-muted)" }} className="hover:text-white transition-colors">
              <Github size={16} />
            </a>
            <a href="https://www.linkedin.com/in/tabasum-khan/" target="_blank" rel="noopener noreferrer"
              style={{ color: "var(--text-muted)" }} className="transition-colors hover:text-blue-400">
              <Linkedin size={16} />
            </a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 text-xs font-mono p-2 rounded-lg transition-all"
              style={{ color: "var(--text-muted)", background: "var(--card-bg)", border: "1px solid var(--border)" }}>
              <ArrowUp size={12} /> TOP
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
