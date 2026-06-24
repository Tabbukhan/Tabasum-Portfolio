"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const NODES = [
  { id: "center", label: "Tabasum Khan", x: 50, y: 50, color: "#3B82F6", size: 64, description: "Senior DevOps & Platform Engineer | 3+ years building cloud-native infrastructure" },
  { id: "aws", label: "AWS", x: 20, y: 20, color: "#FF9900", size: 48, description: "EC2, EKS, ECR, RDS, S3, IAM, CloudWatch, Lambda, VPC — solutions architect certified" },
  { id: "azure", label: "Azure", x: 80, y: 20, color: "#0078D4", size: 48, description: "AKS, Azure Policy, APIM, Blob Storage, Container Registry, Azure DevOps" },
  { id: "terraform", label: "Terraform", x: 15, y: 55, color: "#7B42BC", size: 44, description: "Infrastructure-as-Code for AWS and Azure. Policy-as-Code for cloud governance." },
  { id: "k8s", label: "Kubernetes", x: 85, y: 55, color: "#326CE5", size: 44, description: "AKS, EKS, K3s — cluster management, RBAC, networking, KEDA autoscaling" },
  { id: "docker", label: "Docker", x: 25, y: 82, color: "#2496ED", size: 40, description: "Container builds, multi-stage Dockerfiles, Docker Compose, image security" },
  { id: "argocd", label: "ArgoCD", x: 50, y: 88, color: "#EF7B4D", size: 40, description: "GitOps continuous delivery — auto-sync, progressive rollouts, health checks" },
  { id: "helm", label: "Helm", x: 75, y: 82, color: "#0F1689", size: 38, description: "Kubernetes package manager — chart authoring, release management" },
  { id: "prometheus", label: "Prometheus", x: 10, y: 32, color: "#E6522C", size: 36, description: "Metrics collection, alerting rules, Grafana dashboards for infrastructure observability" },
  { id: "keda", label: "KEDA", x: 90, y: 35, color: "#22C55E", size: 36, description: "Kubernetes Event-Driven Autoscaling — scale workloads based on external events" },
  { id: "github", label: "GitHub Actions", x: 50, y: 15, color: "#6366F1", size: 40, description: "CI/CD pipelines, OIDC auth, matrix builds, reusable workflows, security scanning" },
  { id: "karpenter", label: "Karpenter", x: 92, y: 68, color: "#06B6D4", size: 34, description: "Node provisioning automation for Kubernetes — just-in-time node scaling" },
];

const CONNECTIONS = [
  ["center", "aws"], ["center", "azure"], ["center", "terraform"],
  ["center", "k8s"], ["center", "docker"], ["center", "argocd"],
  ["center", "helm"], ["center", "github"],
  ["k8s", "keda"], ["k8s", "karpenter"], ["k8s", "helm"],
  ["argocd", "k8s"], ["docker", "k8s"], ["github", "docker"],
  ["terraform", "aws"], ["terraform", "azure"],
];

export default function AboutSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  const getNode = (id: string) => NODES.find(n => n.id === id)!;
  const hoverNode = hovered ? getNode(hovered) : null;

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// SYSTEM ARCHITECTURE</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Cloud <span className="gradient-text">Engineering Mind</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            An interactive map of the technologies and platforms that power Tabasum's engineering stack.
            Hover nodes to explore.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Architecture diagram */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-6 relative" style={{ height: 520 }}>
              <div className="absolute top-4 left-4 text-xs font-mono text-slate-500">ARCHITECTURE_DIAGRAM.svg</div>
              
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                {/* Connection lines */}
                {CONNECTIONS.map(([a, b], i) => {
                  const na = getNode(a), nb = getNode(b);
                  const isActive = hovered === a || hovered === b;
                  return (
                    <line
                      key={i}
                      x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                      stroke={isActive ? "#3B82F6" : "rgba(59,130,246,0.12)"}
                      strokeWidth={isActive ? 0.4 : 0.2}
                      strokeDasharray={isActive ? "none" : "1,1"}
                    />
                  );
                })}

                {/* Nodes */}
                {NODES.map((node) => {
                  const isHovered = hovered === node.id;
                  const isCenter = node.id === "center";
                  const scale = isHovered ? 1.2 : 1;
                  
                  return (
                    <g
                      key={node.id}
                      onMouseEnter={() => setHovered(node.id)}
                      onMouseLeave={() => setHovered(null)}
                      style={{ cursor: "pointer" }}
                    >
                      {/* Glow circle */}
                      {isHovered && (
                        <circle
                          cx={node.x} cy={node.y}
                          r={(node.size / 100) * 8}
                          fill={node.color}
                          opacity={0.2}
                        />
                      )}
                      {/* Main circle */}
                      <circle
                        cx={node.x} cy={node.y}
                        r={(node.size / 100) * 5 * scale}
                        fill={isHovered ? node.color + "30" : node.color + "15"}
                        stroke={node.color}
                        strokeWidth={isHovered ? 0.5 : isCenter ? 0.4 : 0.25}
                        style={{ transition: "all 0.2s" }}
                      />
                      {/* Label */}
                      <text
                        x={node.x} y={node.y + 0.4}
                        textAnchor="middle" dominantBaseline="middle"
                        fontSize={isCenter ? 2 : 1.6}
                        fill={isHovered ? node.color : "#94a3b8"}
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={isCenter ? "bold" : "normal"}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Info panel */}
          <div className="space-y-4">
            {/* Hover info */}
            <div className="glass rounded-2xl p-5 min-h-[160px]">
              {hoverNode ? (
                <motion.div
                  key={hoverNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ background: hoverNode.color }} />
                    <span className="font-mono font-bold" style={{ color: hoverNode.color }}>
                      {hoverNode.label}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{hoverNode.description}</p>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500 text-sm font-mono text-center">
                  <div>
                    <div className="text-2xl mb-2">⚡</div>
                    Hover any node to explore the stack
                  </div>
                </div>
              )}
            </div>

            {/* Quick bio */}
            <div className="glass rounded-2xl p-5 space-y-3">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">PROFILE</div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Platform engineer who thinks in systems, not tools. Tabasum builds production-grade infrastructure that teams depend on — automating everything from provisioning to deployment to observability.
              </p>
              <div className="space-y-2">
                {[
                  { label: "Philosophy", value: "GitOps-first, automate everything" },
                  { label: "Focus", value: "Platform Engineering at scale" },
                  { label: "Location", value: "Bhopal, Madhya Pradesh 🇮🇳" },
                ].map(item => (
                  <div key={item.label} className="flex justify-between text-xs">
                    <span className="text-slate-500 font-mono">{item.label}</span>
                    <span className="text-slate-300">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { val: "3+", label: "Years" },
                { val: "2", label: "AWS Certs" },
                { val: "5+", label: "Projects" },
                { val: "12+", label: "Tools" },
              ].map(m => (
                <div key={m.label} className="metric-card">
                  <div className="text-2xl font-bold gradient-text-blue">{m.val}</div>
                  <div className="text-xs text-slate-500 font-mono mt-1">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
