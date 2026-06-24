"use client";
import { motion } from "framer-motion";
import { Github, Star, GitFork, Eye } from "lucide-react";

const REPOS = [
  { name: "gitops-cicd-pipeline", desc: "Full GitOps pipeline with Jenkins + ArgoCD + Kubernetes", stars: 12, forks: 4, lang: "Dockerfile", color: "#2496ED" },
  { name: "terraform-azure-infra", desc: "Azure infrastructure modules with Policy-as-Code", stars: 8, forks: 3, lang: "HCL", color: "#7B42BC" },
  { name: "k8s-deployment-manifests", desc: "Production Kubernetes manifests with Helm charts", stars: 15, forks: 6, lang: "YAML", color: "#326CE5" },
  { name: "secure-cicd-oidc", desc: "Keyless CI/CD using GitHub OIDC + AWS ECR", stars: 9, forks: 2, lang: "YAML", color: "#22C55E" },
  { name: "k3s-upgrade-workflows", desc: "Automated K3s cluster upgrade management", stars: 6, forks: 1, lang: "Shell", color: "#F59E0B" },
  { name: "devops-ai-agent", desc: "AI-powered DevOps assistant built with Ollama", stars: 22, forks: 7, lang: "Python", color: "#3B82F6" },
];

const LANGS = [
  { name: "HCL", pct: 35, color: "#7B42BC" },
  { name: "YAML", pct: 30, color: "#326CE5" },
  { name: "Dockerfile", pct: 15, color: "#2496ED" },
  { name: "Shell", pct: 12, color: "#22C55E" },
  { name: "Python", pct: 8, color: "#F59E0B" },
];

export default function GithubSection() {
  return (
    <section id="github" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// git log --all --graph</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            GitHub <span className="gradient-text">Activity</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://github.com/Tabbukhan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-blue-400 transition-colors"
            >
              <Github size={16} />
              github.com/Tabbukhan
            </a>
          </div>
        </motion.div>

        {/* Language distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 mb-8"
        >
          <div className="text-xs font-mono text-slate-500 mb-4 uppercase">Language Distribution</div>
          <div className="flex h-3 rounded-full overflow-hidden mb-4">
            {LANGS.map(l => (
              <motion.div
                key={l.name}
                style={{ width: `${l.pct}%`, background: l.color }}
                initial={{ width: 0 }}
                whileInView={{ width: `${l.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {LANGS.map(l => (
              <div key={l.name} className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                {l.name} {l.pct}%
              </div>
            ))}
          </div>
        </motion.div>

        {/* Repos grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REPOS.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/Tabbukhan/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5 card-hover block"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Github size={14} className="text-slate-400" />
                  <span className="text-sm font-mono font-semibold text-blue-400">{repo.name}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">{repo.desc}</p>
              <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: repo.color }} />
                  {repo.lang}
                </span>
                <span className="flex items-center gap-1"><Star size={10} /> {repo.stars}</span>
                <span className="flex items-center gap-1"><GitFork size={10} /> {repo.forks}</span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://github.com/Tabbukhan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-sm font-mono text-slate-300 hover:text-blue-400 hover:border-blue-500/30 transition-all border border-white/5"
          >
            <Github size={16} />
            View All Repositories →
          </a>
        </div>
      </div>
    </section>
  );
}
