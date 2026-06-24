"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, MapPin, Copy, Check, Calendar, Download } from "lucide-react";

const CONTACT_ITEMS = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "tabasumkhanmca@gmail.com",
    href: "mailto:tabasumkhanmca@gmail.com",
    color: "#3B82F6",
    copyable: true,
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/Tabbukhan",
    href: "https://github.com/Tabbukhan",
    color: "#6366F1",
    copyable: false,
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "linkedin.com/in/tabasum-khan",
    href: "https://www.linkedin.com/in/tabasum-khan/",
    color: "#06B6D4",
    copyable: false,
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "Bhopal, Madhya Pradesh, India",
    href: null,
    color: "#22C55E",
    copyable: false,
  },
];

export default function ContactSection() {
  const [copied, setCopied] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio Inquiry from ${formState.name}`,
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        setSent(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to send message. Please try again or email directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-xs font-mono text-blue-400 uppercase tracking-widest mb-3">// MISSION CONTROL</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Initialize <span className="gradient-text">Contact</span>
          </h2>
          <p className="text-slate-400">Open to senior DevOps and Platform Engineering opportunities</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Contact info */}
          <div className="space-y-4">
            {/* Status */}
            <div className="glass-blue rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div>
                <div className="font-semibold text-white">Available for Opportunities</div>
                <div className="text-sm text-slate-400 font-mono">Status: ACCEPTING_CONNECTIONS</div>
              </div>
            </div>

            {/* Contact cards */}
            {CONTACT_ITEMS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-4 flex items-center gap-4 card-hover"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: item.color + "20", color: item.color }}>
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-mono text-slate-500 mb-0.5">{item.label}</div>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-slate-200 hover:text-blue-400 transition-colors truncate block">
                      {item.value}
                    </a>
                  ) : (
                    <div className="text-sm text-slate-200 truncate">{item.value}</div>
                  )}
                </div>
                {item.copyable && (
                  <button
                    onClick={() => copy(item.value, item.label)}
                    className="flex-shrink-0 p-2 rounded-lg hover:bg-white/5 transition-colors text-slate-400 hover:text-blue-400"
                  >
                    {copied === item.label ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  </button>
                )}
              </motion.div>
            ))}

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="/resume.pdf"
                download
                className="flex items-center justify-center gap-2 p-3 glass rounded-xl text-sm font-mono text-slate-300 hover:text-blue-400 hover:border-blue-500/30 transition-all border border-white/5"
              >
                <Download size={14} />
                Download CV
              </a>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 glass rounded-xl text-sm font-mono text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all border border-white/5"
              >
                <Calendar size={14} />
                Schedule Call
              </a>
            </div>
          </div>

          {/* Right — Message form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-6"
          >
            <div className="text-xs font-mono text-slate-500 mb-6 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              COMPOSE_MESSAGE.sh
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-2">--name</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                  placeholder="Your name"
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-2">--email</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                  placeholder="your@email.com"
                  required
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 mb-2">--message</label>
                <textarea
                  value={formState.message}
                  onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                  placeholder="Hello Tabasum, I'd like to discuss an opportunity..."
                  required
                  rows={5}
                  className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sent ? (
                  <>
                    <Check size={16} className="text-green-300" />
                    Message Sent Successfully!
                  </>
                ) : sending ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
