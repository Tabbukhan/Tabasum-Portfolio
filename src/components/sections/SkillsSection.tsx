"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    id: "cloud",
    label: "Cloud Platforms",
    color: "#3B82F6",
    skills: [
      { name: "AWS", icon: "☁️", level: 90, desc: "EC2, EKS, ECR, S3, RDS, Lambda, CloudWatch, IAM, VPC", years: "3 yrs", projects: 10 },
      { name: "Azure", icon: "🔷", level: 85, desc: "AKS, Azure Policy, APIM, Container Registry, Blob Storage", years: "2 yrs", projects: 6 },
    ],
  },
  {
    id: "containers",
    label: "Containers & Orchestration",
    color: "#06B6D4",
    skills: [
      { name: "Kubernetes", icon: "⚓", level: 92, desc: "AKS, EKS, K3s, RBAC, networking, HPA, PDB, StatefulSets", years: "3 yrs", projects: 12 },
      { name: "Docker", icon: "🐳", level: 95, desc: "Multi-stage builds, Compose, image optimization, security scanning", years: "3 yrs", projects: 15 },
      { name: "Helm", icon: "⛵", level: 80, desc: "Chart authoring, templating, release management, OCI charts", years: "2 yrs", projects: 8 },
      { name: "KEDA", icon: "📈", level: 75, desc: "Event-driven autoscaling, Kafka, queue-based scaling triggers", years: "1 yr", projects: 4 },
      { name: "Karpenter", icon: "🚀", level: 70, desc: "Just-in-time node provisioning, spot instance management", years: "1 yr", projects: 3 },
    ],
  },
  {
    id: "iac",
    label: "Infrastructure as Code",
    color: "#7B42BC",
    skills: [
      { name: "Terraform", icon: "⚙️", level: 88, desc: "AWS & Azure provisioning, modules, remote state, Policy-as-Code", years: "2 yrs", projects: 10 },
      { name: "ArgoCD", icon: "🎯", level: 85, desc: "GitOps delivery, app sync, progressive rollouts, RBAC", years: "2 yrs", projects: 8 },
    ],
  },
  {
    id: "cicd",
    label: "CI/CD & Automation",
    color: "#22C55E",
    skills: [
      { name: "GitHub Actions", icon: "🔄", level: 90, desc: "OIDC auth, matrix builds, reusable workflows, security gates", years: "2 yrs", projects: 10 },
      { name: "Jenkins", icon: "🔧", level: 88, desc: "Declarative pipelines, shared libraries, parallel stages", years: "3 yrs", projects: 12 },
      { name: "GitLab CI", icon: "🦊", level: 75, desc: "Pipeline-as-code, environments, container registry integration", years: "1 yr", projects: 5 },
    ],
  },
  {
    id: "observability",
    label: "Observability",
    color: "#F59E0B",
    skills: [
      { name: "Prometheus", icon: "📊", level: 80, desc: "Metrics scraping, alerting rules, custom exporters", years: "2 yrs", projects: 7 },
      { name: "Grafana", icon: "📈", level: 75, desc: "Dashboard building, data sources, alerting, visualization", years: "2 yrs", projects: 6 },
    ],
  },
  {
    id: "security",
    label: "Security",
    color: "#EF4444",
    skills: [
      { name: "TruffleHog", icon: "🔍", level: 70, desc: "Secret detection, git history scanning, CI integration", years: "1 yr", projects: 4 },
      { name: "Semgrep", icon: "🛡️", level: 68, desc: "Static analysis, SAST, custom rules, policy enforcement", years: "1 yr", projects: 4 },
      { name: "OIDC", icon: "🔐", level: 82, desc: "GitHub OIDC for AWS/Azure auth, keyless deployments", years: "2 yrs", projects: 6 },
    ],
  },
];

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("cloud");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const category = SKILL_CATEGORIES.find(c => c.id === activeCategory)!;

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// TECH STACK</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-400">Interactive cloud service map — click categories to explore</p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {SKILL_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-mono transition-all border ${
                activeCategory === cat.id
                  ? "border-transparent text-white"
                  : "border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
              style={activeCategory === cat.id ? {
                background: cat.color + "20",
                borderColor: cat.color + "60",
                color: cat.color,
              } : {}}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="glass rounded-xl p-5 card-hover"
                  style={{
                    borderColor: hoveredSkill === skill.name ? category.color + "40" : undefined,
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <div className="font-bold text-white">{skill.name}</div>
                      <div className="text-xs font-mono text-slate-500">{skill.years} · {skill.projects} projects</div>
                    </div>
                    <div className="ml-auto text-sm font-mono font-bold" style={{ color: category.color }}>
                      {skill.level}%
                    </div>
                  </div>

                  {/* Level bar */}
                  <div className="h-1.5 bg-slate-800 rounded-full mb-3 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${category.color}, ${category.color}80)` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                    />
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">{skill.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All skills pill cloud */}
        <div className="mt-12 text-center">
          <div className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">All Technologies</div>
          <div className="flex flex-wrap justify-center gap-2">
            {SKILL_CATEGORIES.flatMap(c => c.skills).map(s => (
              <span key={s.name} className="skill-badge cursor-default">{s.icon} {s.name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
