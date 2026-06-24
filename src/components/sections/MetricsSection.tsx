"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const METRICS = [
  { label: "Projects Delivered", value: 12, unit: "+", color: "#3B82F6", icon: "📦" },
  { label: "Deployments", value: 200, unit: "+", color: "#06B6D4", icon: "🚀" },
  { label: "Containers Managed", value: 500, unit: "+", color: "#22C55E", icon: "🐳" },
  { label: "K8s Clusters", value: 15, unit: "+", color: "#8B5CF6", icon: "⚓" },
  { label: "CI/CD Pipelines", value: 47, unit: "", color: "#F59E0B", icon: "🔄" },
  { label: "Automation Tasks", value: 300, unit: "+", color: "#EF4444", icon: "⚡" },
  { label: "Cloud Platforms", value: 2, unit: "", color: "#EC4899", icon: "☁️" },
  { label: "Years Experience", value: 3, unit: "+", color: "#14B8A6", icon: "📅" },
  { label: "Certifications", value: 2, unit: "", color: "#FF9900", icon: "🏆" },
  { label: "GitOps Workflows", value: 25, unit: "+", color: "#6366F1", icon: "🔀" },
  { label: "IaC Resources", value: 1000, unit: "+", color: "#10B981", icon: "⚙️" },
  { label: "Uptime SLA", value: 99.9, unit: "%", color: "#0EA5E9", icon: "📊" },
];

function Counter({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = (Date.now() - start) / (duration * 1000);
          const progress = Math.min(elapsed, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
          else setCount(target);
        };
        requestAnimationFrame(tick);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <div ref={ref}>{count}</div>;
}

export default function MetricsSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// PLATFORM METRICS</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Infrastructure at <span className="gradient-text">Scale</span>
          </h2>
          <p style={{ color: "var(--text-secondary)" }} className="">Real numbers from production systems</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="metric-card group cursor-default"
            >
              <div className="text-2xl mb-2">{metric.icon}</div>
              <div className="text-2xl sm:text-3xl font-bold font-mono flex items-end justify-center gap-0.5"
                style={{ color: metric.color }}>
                <Counter target={metric.value} />
                <span className="text-lg">{metric.unit}</span>
              </div>
              <div className="text-xs text-slate-400 mt-2 font-mono leading-tight">{metric.label}</div>
              
              {/* Hover glow line */}
              <div className="h-0.5 w-0 group-hover:w-full mx-auto mt-3 rounded-full transition-all duration-500"
                style={{ background: metric.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
