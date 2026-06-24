"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    name: "Full GitOps CI/CD Pipeline",
    status: "PRODUCTION",
    statusColor: "#22C55E",
    emoji: "🚀",
    description: "End-to-end GitOps pipeline with automated build, test, and deploy cycle. Git is the single source of truth — any commit triggers the full deployment chain.",
    problem: "Manual deployment processes causing inconsistency and downtime in microservices environment.",
    impact: "60% reduction in deployment time, 100% deployment consistency, zero-touch production releases.",
    stack: ["Jenkins", "ArgoCD", "DockerHub", "Kubernetes", "Helm", "Git"],
    architecture: ["GitHub Push", "→ Jenkins Build", "→ Docker Build & Push", "→ ArgoCD Sync", "→ K8s Deploy"],
    infra: "Kubernetes cluster (3 node), ArgoCD running in-cluster, Jenkins on dedicated EC2",
    repo: "https://github.com/Tabbukhan",
    tags: ["GitOps", "CI/CD", "Kubernetes"],
    color: "#3B82F6",
  },
  {
    id: 2,
    name: "Multi-Container App Deployment",
    status: "PRODUCTION",
    statusColor: "#22C55E",
    emoji: "🐳",
    description: "Full-stack multi-container application deployed across environments using Docker Compose for local dev and Kubernetes + Terraform for cloud deployment.",
    problem: "Dev-prod parity issues and manual cloud provisioning slowing down release cycles.",
    impact: "Identical environments from laptop to production, infrastructure reproducible in minutes.",
    stack: ["Docker", "Docker Compose", "Kubernetes", "Terraform", "AWS EKS"],
    architecture: ["Docker Compose (local)", "→ Terraform provision", "→ EKS cluster", "→ K8s manifests", "→ Live app"],
    infra: "AWS EKS, ECR, VPC with private subnets, ALB ingress",
    repo: "https://github.com/Tabbukhan",
    tags: ["Docker", "Kubernetes", "Terraform", "AWS"],
    color: "#06B6D4",
  },
  {
    id: 3,
    name: "Azure Policy-as-Code Governance",
    status: "PRODUCTION",
    statusColor: "#22C55E",
    emoji: "🛡️",
    description: "Enterprise cloud governance framework using Azure Policy and Terraform. Enforces security, compliance, and tagging standards across all Azure subscriptions automatically.",
    problem: "Ad-hoc cloud resource creation causing security gaps and uncontrolled cloud spend.",
    impact: "100% policy compliance across subscriptions, automated remediation, cost savings via tagging enforcement.",
    stack: ["Azure Policy", "Terraform", "Azure DevOps", "ARM Templates"],
    architecture: ["Terraform plan", "→ Policy definitions", "→ Initiative assignment", "→ Auto remediation", "→ Compliance report"],
    infra: "Azure Management Groups, Policy assignments at subscription level",
    repo: "https://github.com/Tabbukhan",
    tags: ["Azure", "Policy", "Governance", "Terraform"],
    color: "#0078D4",
  },
  {
    id: 4,
    name: "Secure CI/CD with GitHub OIDC",
    status: "PRODUCTION",
    statusColor: "#22C55E",
    emoji: "🔐",
    description: "Keyless, credential-free CI/CD pipeline using GitHub OIDC to assume AWS IAM roles. Eliminates long-lived AWS credentials from CI/CD completely.",
    problem: "Long-lived AWS access keys in GitHub Secrets — a major security vulnerability risk.",
    impact: "Zero long-lived credentials, least-privilege IAM roles, full audit trail per deployment.",
    stack: ["GitHub Actions", "AWS ECR", "IAM OIDC", "Docker", "Kubernetes"],
    architecture: ["GitHub Push", "→ OIDC token", "→ AWS AssumeRole", "→ ECR push", "→ K8s deploy"],
    infra: "AWS IAM OIDC provider, ECR repository, EKS cluster",
    repo: "https://github.com/Tabbukhan",
    tags: ["Security", "GitHub Actions", "AWS", "OIDC"],
    color: "#EF4444",
  },
  {
    id: 5,
    name: "K3s Upgrade Workflow Automation",
    status: "STABLE",
    statusColor: "#F59E0B",
    emoji: "⚡",
    description: "Standardized, automated upgrade workflow for K3s Kubernetes clusters. Ensures safe, tested, and documented upgrade paths with rollback capability.",
    problem: "Manual K3s upgrades were risky, undocumented, and caused cluster instability.",
    impact: "Fully automated, tested upgrade process. Rollback in under 5 minutes. Zero-downtime upgrades.",
    stack: ["K3s", "System Upgrade Controller", "Shell Scripts", "GitHub Actions"],
    architecture: ["New K3s version", "→ Test in staging", "→ Automated upgrade plan", "→ Rolling update", "→ Health check"],
    infra: "K3s cluster, System Upgrade Controller, GitHub Actions for orchestration",
    repo: "https://github.com/Tabbukhan",
    tags: ["K3s", "Kubernetes", "Automation"],
    color: "#22C55E",
  },
];

export default function ProjectsSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// kubectl get deployments</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Engineering <span className="gradient-text">Showcases</span>
          </h2>
          <p className="text-slate-400">Production deployments and infrastructure projects — click to expand deployment details</p>
        </motion.div>

        <div className="space-y-4">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl overflow-hidden"
              style={{ borderColor: expanded === project.id ? project.color + "30" : "rgba(255,255,255,0.05)" }}
            >
              {/* Header row */}
              <button
                className="w-full p-5 text-left hover:bg-white/2 transition-colors"
                onClick={() => setExpanded(expanded === project.id ? null : project.id)}
              >
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-2xl">{project.emoji}</span>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap mb-1">
                      <span className="font-bold text-white">{project.name}</span>
                      <span className="text-xs font-mono px-2 py-0.5 rounded"
                        style={{ background: project.statusColor + "20", color: project.statusColor }}>
                        ● {project.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 line-clamp-1">{project.description}</p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="hidden sm:flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="skill-badge">{tag}</span>
                      ))}
                    </div>
                    <div className="text-slate-500">
                      {expanded === project.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded details */}
              <AnimatePresence>
                {expanded === project.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-white/5 pt-5">
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Problem / Impact */}
                        <div className="space-y-4">
                          <div>
                            <div className="text-xs font-mono text-slate-500 uppercase mb-2">PROBLEM</div>
                            <p className="text-sm text-slate-300">{project.problem}</p>
                          </div>
                          <div>
                            <div className="text-xs font-mono text-slate-500 uppercase mb-2">IMPACT</div>
                            <p className="text-sm text-slate-300">{project.impact}</p>
                          </div>
                          <div>
                            <div className="text-xs font-mono text-slate-500 uppercase mb-2">INFRASTRUCTURE</div>
                            <p className="text-sm text-slate-300">{project.infra}</p>
                          </div>
                        </div>

                        {/* Architecture flow */}
                        <div>
                          <div className="text-xs font-mono text-slate-500 uppercase mb-3">DEPLOYMENT FLOW</div>
                          <div className="space-y-2">
                            {project.architecture.map((step, j) => (
                              <div key={j} className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded flex items-center justify-center text-xs font-mono flex-shrink-0"
                                  style={{ background: project.color + "20", color: project.color }}>
                                  {j + 1}
                                </div>
                                <span className="text-sm font-mono text-slate-300">{step.replace("→ ", "")}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech stack */}
                        <div>
                          <div className="text-xs font-mono text-slate-500 uppercase mb-3">TECH STACK</div>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.stack.map(t => (
                              <span key={t} className="skill-badge">{t}</span>
                            ))}
                          </div>
                          <div className="flex gap-3">
                            <a href={project.repo} target="_blank" rel="noopener noreferrer"
                              className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-blue-400 transition-colors">
                              <Github size={14} /> View Code
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
