"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const CERTS = [
  {
    id: 1,
    title: "AWS Certified Solutions Architect",
    subtitle: "Associate",
    issuer: "Amazon Web Services",
    year: "2023",
    badge: "SAA-C03",
    color: "#FF9900",
    gradient: "from-orange-500/20 to-yellow-500/10",
    skills: ["EC2", "EKS", "S3", "RDS", "VPC", "IAM", "CloudWatch", "ELB"],
    description: "Validates expertise in designing distributed systems on AWS — fault-tolerant, high-availability architectures with cost optimization.",
    verifyUrl: "https://aws.amazon.com/verification",
  },
  {
    id: 2,
    title: "AWS Certified Cloud Practitioner",
    subtitle: "Foundational",
    issuer: "Amazon Web Services",
    year: "2022",
    badge: "CLF-C02",
    color: "#FF9900",
    gradient: "from-orange-500/15 to-amber-500/10",
    skills: ["Cloud Concepts", "AWS Services", "Security", "Billing", "Cloud Economics"],
    description: "Foundation-level certification validating broad understanding of AWS cloud, services, security, and economics.",
    verifyUrl: "https://aws.amazon.com/verification",
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// VERIFIED CREDENTIALS</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400">AWS-verified cloud expertise</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTS.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30, rotateY: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.02, rotateY: 3 }}
              className="holo-card rounded-2xl p-6 relative overflow-hidden group"
              style={{
                background: `linear-gradient(135deg, rgba(255,153,0,0.1), rgba(255,153,0,0.05))`,
                borderColor: cert.color + "40",
              }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: "linear-gradient(105deg, transparent 40%, rgba(255,153,0,0.1) 50%, transparent 60%)",
                }} />

              {/* AWS Logo placeholder */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: cert.color + "20", border: `1px solid ${cert.color}40` }}>
                    ☁️
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500">{cert.issuer}</div>
                    <div className="text-xs font-mono px-2 py-0.5 rounded mt-1"
                      style={{ background: cert.color + "20", color: cert.color }}>
                      {cert.badge}
                    </div>
                  </div>
                </div>
                <Award size={20} style={{ color: cert.color }} />
              </div>

              <h3 className="text-lg font-bold text-white mb-1">{cert.title}</h3>
              <div className="text-sm mb-3" style={{ color: cert.color }}>{cert.subtitle} · {cert.year}</div>
              
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">{cert.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {cert.skills.map(skill => (
                  <span key={skill} className="text-xs font-mono px-2 py-0.5 rounded"
                    style={{ background: cert.color + "15", color: cert.color + "cc" }}>
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-mono transition-colors"
                style={{ color: cert.color }}
              >
                <ExternalLink size={12} />
                Verify Certificate
              </a>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-20 h-20 opacity-10"
                style={{
                  background: `radial-gradient(circle at 100% 100%, ${cert.color}, transparent)`,
                }} />
            </motion.div>
          ))}
        </div>

        {/* Currently studying banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 glass-blue rounded-xl p-4 flex items-center gap-4"
        >
          <div className="text-2xl">📚</div>
          <div>
            <div className="text-sm font-semibold text-blue-300">Currently Studying</div>
            <div className="text-xs text-slate-400 font-mono">Certified Kubernetes Administrator (CKA) · In Progress</div>
          </div>
          <div className="ml-auto text-xs font-mono text-blue-400/60">2025</div>
        </motion.div>
      </div>
    </section>
  );
}
