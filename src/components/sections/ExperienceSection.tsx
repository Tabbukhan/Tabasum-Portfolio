"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { GitCommit, ChevronDown, ChevronUp, MapPin, Calendar, ExternalLink } from "lucide-react";

const COMMITS = [
  {
    hash: "a3f2b1c",
    branch: "main",
    type: "work",
    company: "CloudNexus",
    role: "DevOps Engineer",
    period: "Jul 2025 – Present",
    location: "Bhopal, India",
    color: "#3B82F6",
    status: "CURRENT",
    highlights: [
      "Cloud-native platform engineering and infrastructure automation",
      "Kubernetes cluster management for production workloads",
      "GitOps workflows implementation with ArgoCD",
      "Multi-cloud architecture across AWS and Azure",
      "Platform tooling and developer experience improvements",
    ],
    tags: ["Kubernetes", "AWS", "Azure", "GitOps", "ArgoCD", "Terraform"],
  },
  {
    hash: "7d9e4a2",
    branch: "main",
    type: "work",
    company: "Zappian India",
    role: "DevOps Engineer",
    period: "Jun 2021 – Jul 2024",
    location: "Remote",
    color: "#06B6D4",
    status: "COMPLETED",
    highlights: [
      "Built and maintained CI/CD pipelines using Jenkins and Git",
      "Provisioned and managed AWS infrastructure (EC2, EKS, S3, RDS, VPC)",
      "Containerized applications using Docker and orchestrated with Kubernetes",
      "Implemented TruffleHog and Semgrep for security scanning in pipelines",
      "Reduced deployment time by 60% through pipeline optimization",
      "Automated infrastructure provisioning with Terraform IaC",
    ],
    tags: ["Jenkins", "AWS", "Docker", "Kubernetes", "Terraform", "Security"],
  },
  {
    hash: "2c8f5e1",
    branch: "education",
    type: "education",
    company: "Sage University Bhopal",
    role: "Master of Computer Applications (MCA)",
    period: "2021 – 2023",
    location: "Bhopal, India",
    color: "#22C55E",
    status: "GRADUATED",
    highlights: [
      "Specialized in cloud computing and distributed systems",
      "Thesis on container orchestration and microservices architecture",
      "Academic foundation for DevOps engineering practices",
    ],
    tags: ["Cloud Computing", "Distributed Systems", "CS Fundamentals"],
  },
  {
    hash: "5a1d7c3",
    branch: "education",
    type: "education",
    company: "Barkatullah University",
    role: "BSc Computer Science",
    period: "2018 – 2021",
    location: "Bhopal, India",
    color: "#8B5CF6",
    status: "GRADUATED",
    highlights: [
      "Core computer science fundamentals, algorithms, and data structures",
      "First exposure to Linux systems administration and networking",
      "Foundation for cloud infrastructure engineering career",
    ],
    tags: ["CS Fundamentals", "Linux", "Networking", "Algorithms"],
  },
  {
    hash: "9b3e2f8",
    branch: "certifications",
    type: "cert",
    company: "Amazon Web Services",
    role: "AWS Certified Solutions Architect – Associate",
    period: "2023",
    location: "Certification",
    color: "#FF9900",
    status: "CERTIFIED",
    highlights: [
      "Designing fault-tolerant, highly available AWS architectures",
      "Multi-tier application design with EC2, ELB, RDS, and S3",
      "Cost optimization and performance efficiency on AWS",
    ],
    tags: ["AWS", "Architecture", "Cloud Design", "SAA-C03"],
  },
  {
    hash: "1f7a9d4",
    branch: "certifications",
    type: "cert",
    company: "Amazon Web Services",
    role: "AWS Certified Cloud Practitioner",
    period: "2022",
    location: "Certification",
    color: "#FF9900",
    status: "CERTIFIED",
    highlights: [
      "Cloud concepts, AWS services, security, and compliance",
      "Cloud economics and billing fundamentals",
      "Foundation certification validating cloud knowledge",
    ],
    tags: ["AWS", "Cloud Fundamentals", "CLF-C02"],
  },
];

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState<string | null>("a3f2b1c");

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// GIT LOG --oneline</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Career <span className="gradient-text">Timeline</span>
          </h2>
          <p style={{ color: "var(--text-secondary)" }} className="">Every milestone, like a git commit history.</p>
        </motion.div>

        {/* Branch legend */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {[
            { branch: "main", color: "#3B82F6", label: "Work Experience" },
            { branch: "education", color: "#22C55E", label: "Education" },
            { branch: "certifications", color: "#FF9900", label: "Certifications" },
          ].map(b => (
            <div key={b.branch} className="flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-mono">
              <div className="w-2 h-2 rounded-full" style={{ background: b.color }} />
              <span style={{ color: "var(--text-secondary)" }} className="">{b.branch}</span>
              <span className="text-slate-600">→</span>
              <span className="text-slate-300">{b.label}</span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Main line */}
          <div className="absolute left-[30px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/60 via-cyan-500/40 to-transparent" />

          <div className="space-y-4">
            {COMMITS.map((commit, i) => (
              <motion.div
                key={commit.hash}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16"
              >
                {/* Commit dot */}
                <div
                  className="absolute left-[22px] top-5 w-4 h-4 rounded-full border-2 z-10 flex items-center justify-center"
                  style={{ background: commit.color + "20", borderColor: commit.color }}
                >
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: commit.color }} />
                </div>

                {/* Commit card */}
                <div className="glass rounded-xl overflow-hidden card-hover border border-white/5"
                  style={{ borderColor: expanded === commit.hash ? commit.color + "30" : undefined }}>
                  
                  {/* Header */}
                  <button
                    className="w-full p-4 text-left"
                    onClick={() => setExpanded(expanded === commit.hash ? null : commit.hash)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <span className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded">
                            {commit.hash}
                          </span>
                          <span className="text-xs font-mono px-2 py-0.5 rounded"
                            style={{ background: commit.color + "20", color: commit.color }}>
                            {commit.branch}
                          </span>
                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                            {commit.status}
                          </span>
                        </div>
                        <div className="font-semibold text-white">{commit.role}</div>
                        <div className="text-sm font-mono" style={{ color: commit.color }}>{commit.company}</div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 font-mono">
                          <span className="flex items-center gap-1"><Calendar size={10} /> {commit.period}</span>
                          <span className="flex items-center gap-1"><MapPin size={10} /> {commit.location}</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0 text-slate-500">
                        {expanded === commit.hash ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </div>
                  </button>

                  {/* Expanded */}
                  {expanded === commit.hash && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-4 pb-4"
                    >
                      <div className="border-t border-white/5 pt-4 space-y-3">
                        <ul className="space-y-2">
                          {commit.highlights.map((h, j) => (
                            <li key={j} className="flex gap-2 text-sm text-slate-300">
                              <span style={{ color: commit.color }} className="flex-shrink-0 mt-0.5">▹</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {commit.tags.map(tag => (
                            <span key={tag} className="skill-badge">{tag}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
