"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, Download, Send, ChevronDown, Sparkles, Building2 } from "lucide-react";
import Image from "next/image";

const FLOATING_BADGES = [
  { label: "AWS Certified", icon: "☁️", pos: "top-4 right-0 sm:right-4", delay: 0 },
  { label: "GitOps", icon: "🔄", pos: "bottom-16 left-0 sm:-left-4", delay: 0.15 },
  { label: "CloudNexus", icon: "🏢", pos: "bottom-4 right-0 sm:right-4", delay: 0.3 },
];

const STATS = [
  { value: "3+", label: "Years Exp." },
  { value: "15+", label: "Projects" },
  { value: "2", label: "AWS Certs" },
];

const ROLES = [
  "DevOps Engineer",
  "Platform Engineer",
  "Cloud Architect",
  "GitOps Practitioner",
  "Infrastructure Automator",
];

function TypeWriter({ texts }: { texts: string[] }) {
  const [display, setDisplay] = useState("");
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    const speed = deleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx(c => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 2000);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx(c => c - 1);
      } else {
        setDeleting(false);
        setTextIdx(i => (i + 1) % texts.length);
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, textIdx, texts]);

  return <span className="text-primary typing-cursor">{display}</span>;
}

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Radial bg glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)" }} />
        <div className="absolute top-1/3 right-1/3 w-[400px] h-[400px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[88vh]">

          {/* ── LEFT — Text content ── */}
          <motion.div
            className="space-y-6 order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium"
              style={{
                background: "rgba(34,197,94,0.1)",
                borderColor: "rgba(34,197,94,0.3)",
                color: "var(--accent)",
              }}
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for Opportunities
            </motion.div>

            {/* Greeting + Name */}
            <div>
              <p className="text-lg font-medium mb-1" style={{ color: "var(--text-secondary)" }}>
                Hello, I'm
              </p>
              <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-2">
                <span style={{ color: "var(--text-primary)" }}>Tabasum </span>
                <span className="gradient-text">Khan</span>
              </h1>
              <div className="text-xl sm:text-2xl font-bold h-8" style={{ color: "var(--text-primary)" }}>
                <TypeWriter texts={ROLES} />
              </div>
            </div>

            {/* Description */}
            <p className="text-base leading-relaxed max-w-lg" style={{ color: "var(--text-secondary)" }}>
              Building meaningful cloud-native platforms and automating infrastructure at scale.{" "}
              <span className="font-semibold" style={{ color: "var(--primary)" }}>CloudNexus</span> DevOps Engineer
              turning Kubernetes and Terraform into production-grade reliability.
            </p>

            {/* Company + Location */}
            <div className="flex items-center gap-5 text-sm font-mono" style={{ color: "var(--text-muted)" }}>
              <span className="flex items-center gap-1.5">
                <Building2 size={14} style={{ color: "var(--primary)" }} /> CloudNexus
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} style={{ color: "var(--primary)" }} /> Bhopal, India
              </span>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-8">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-3xl font-extrabold gradient-text-blue">{s.value}</div>
                  <div className="text-xs font-mono mt-0.5" style={{ color: "var(--text-muted)" }}>{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => document.getElementById("terminal")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 justify-center px-6 py-3 rounded-xl font-semibold text-white transition-all"
                style={{ background: "linear-gradient(135deg, #6366F1, #3B82F6)" }}
              >
                <Sparkles size={16} /> Ask Tabasum AI
              </button>
              <a href="#contact"
                className="flex items-center gap-2 justify-center px-6 py-3 rounded-xl font-semibold transition-all border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                  background: "var(--card-bg)",
                }}>
                <Send size={15} /> Let's Connect →
              </a>
            </div>

            {/* Secondary action */}
            <a href="/resume.pdf" download
              className="inline-flex items-center gap-2 text-sm font-mono transition-colors"
              style={{ color: "var(--text-muted)" }}>
              <Download size={13} />
              <span className="underline underline-offset-4">Download Resume</span>
            </a>
          </motion.div>

          {/* ── RIGHT — Circular photo with glow ring ── */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">

              {/* Outer slow rotating ring */}
              <div className="absolute inset-[-24px] rounded-full border opacity-20"
                style={{ borderColor: "var(--primary)", animation: "spin 20s linear infinite" }} />

              {/* Mid glow ring */}
              <div className="absolute inset-[-10px] rounded-full"
                style={{
                  border: "2px solid transparent",
                  background: "linear-gradient(135deg, rgba(59,130,246,0.6), rgba(139,92,246,0.4), rgba(6,182,212,0.3)) border-box",
                  WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "destination-out",
                  animation: "spin 12s linear infinite reverse",
                }} />

              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4), rgba(139,92,246,0.2), transparent)" }} />

              {/* Main circular image */}
              <div className="absolute inset-0 rounded-full overflow-hidden"
                style={{
                  border: "3px solid rgba(59,130,246,0.4)",
                  boxShadow: "0 0 50px rgba(59,130,246,0.25), 0 0 100px rgba(139,92,246,0.15)",
                }}>
                <Image
                  src="/tabasum.jpg"
                  alt="Tabasum Khan"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -top-2 -right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(12px)",
                  color: "var(--text-primary)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <span>🚀</span> AWS Certified
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.85 }}
                className="absolute bottom-8 -left-8 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(12px)",
                  color: "var(--text-primary)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <span>🔄</span> GitOps
              </motion.div>

              {/* Floating badge — bottom right */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-2 -right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(12px)",
                  color: "var(--text-primary)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <span>🏢</span> CloudNexus
              </motion.div>

              {/* Floating badge — left middle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.95 }}
                className="absolute top-1/2 -translate-y-1/2 -left-12 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold"
                style={{
                  background: "var(--glass-bg)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  backdropFilter: "blur(12px)",
                  color: "var(--text-primary)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                }}
              >
                <span>⚓</span> K8s
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>Scroll to explore</span>
        <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
      </motion.div>
    </section>
  );
}
