"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = [
  { text: "Initializing Platform...", delay: 0 },
  { text: "Loading Kubernetes Cluster...", delay: 600 },
  { text: "Connecting Azure...", delay: 1200 },
  { text: "Authenticating AWS...", delay: 1800 },
  { text: "Loading Terraform State...", delay: 2400 },
  { text: "Starting DevOps Engine...", delay: 2900 },
  { text: "Welcome.", delay: 3400 },
];

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    STEPS.forEach((s, i) => {
      setTimeout(() => setStep(i), s.delay);
    });

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onDone, 500); return 100; }
        return p + 2.5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "#030712" }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 text-center"
      >
        <div className="text-4xl font-bold font-mono mb-2">
          <span className="gradient-text-blue">TK</span>
          <span className="text-white">://cloud</span>
        </div>
        <div className="text-xs text-blue-400 font-mono tracking-widest uppercase">Platform Engineering OS</div>
      </motion.div>

      {/* Terminal lines */}
      <div className="w-96 mb-8 space-y-2">
        {STEPS.slice(0, step + 1).map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-mono text-sm"
          >
            <span className="text-green-400">✓ </span>
            <span className={i === step ? "text-blue-300" : "text-slate-500"}>{s.text}</span>
          </motion.div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-96">
        <div className="flex justify-between text-xs font-mono text-slate-500 mb-2">
          <span>BOOT SEQUENCE</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full loading-bar rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Floating nodes decoration */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-blue-500/30"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 2) * 60}%`,
          }}
          animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
    </motion.div>
  );
}
