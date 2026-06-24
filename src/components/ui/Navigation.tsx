"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Menu, X, Activity, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Ask AI", href: "#terminal", highlight: true },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled]   = useState(false);
  const [hidden, setHidden]       = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lastY, setLastY]         = useState(0);
  const { theme, toggle }         = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > lastY && y > 200);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b" : "bg-transparent"}`}
        style={{ borderColor: scrolled ? "var(--border)" : "transparent" }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold font-mono text-white"
                style={{ background: "linear-gradient(135deg, #6366F1, #3B82F6)" }}>
                TK
              </div>
              <span className="font-mono text-sm hidden sm:block" style={{ color: "var(--text-secondary)" }}>
                tabasum<span style={{ color: "var(--primary)" }}>@cloud</span>
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    item.highlight ? "text-white" : ""
                  }`}
                  style={item.highlight ? {
                    background: "linear-gradient(135deg, #6366F1, #3B82F6)",
                    boxShadow: "0 0 20px rgba(99,102,241,0.3)",
                  } : { color: "var(--text-secondary)" }}
                  onMouseEnter={e => { if (!item.highlight) (e.target as HTMLElement).style.color = "var(--primary)"; }}
                  onMouseLeave={e => { if (!item.highlight) (e.target as HTMLElement).style.color = "var(--text-secondary)"; }}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <a href="https://github.com/Tabbukhan" target="_blank" rel="noopener noreferrer"
                style={{ color: "var(--text-muted)" }}
                className="hover:text-white transition-colors p-1.5">
                <Github size={17} />
              </a>
              <a href="https://www.linkedin.com/in/tabasum-khan/" target="_blank" rel="noopener noreferrer"
                style={{ color: "var(--text-muted)" }}
                className="transition-colors p-1.5 hover:text-blue-400">
                <Linkedin size={17} />
              </a>

              {/* Theme toggle */}
              <button
                onClick={toggle}
                className="p-1.5 rounded-lg transition-all"
                style={{
                  background: "var(--card-bg)",
                  border: "1px solid var(--border)",
                  color: theme === "dark" ? "#FCD34D" : "#6366F1",
                }}
                title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded-full"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}>
                <Activity size={10} className="text-green-400 animate-pulse" />
                <span className="text-xs font-mono text-green-400">ONLINE</span>
              </div>

              <button className="lg:hidden p-1" style={{ color: "var(--text-muted)" }}
                onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 glass pt-20"
          >
            <div className="flex flex-col items-center gap-6 pt-8">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium transition-colors"
                  style={{ color: item.highlight ? "var(--primary)" : "var(--text-secondary)" }}>
                  {item.label}
                </a>
              ))}
              <button onClick={toggle} className="flex items-center gap-2 text-sm mt-4"
                style={{ color: "var(--text-muted)" }}>
                {theme === "dark" ? <><Sun size={16} /> Light Mode</> : <><Moon size={16} /> Dark Mode</>}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
