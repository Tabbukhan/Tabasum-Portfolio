"use client";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import CustomCursor from "@/components/ui/CustomCursor";
import Navigation from "@/components/ui/Navigation";
import Footer from "@/components/ui/Footer";
import FloatingAI from "@/components/ui/FloatingAI";

import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import MetricsSection from "@/components/sections/MetricsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GithubSection from "@/components/sections/GithubSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import TerminalSection from "@/components/sections/TerminalSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen grid-bg" style={{ background: "var(--bg-primary)" }}>
      <AnimatedBackground />
      <CustomCursor />
      <Navigation />
      <HeroSection />
      <MetricsSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <GithubSection />
      <CertificationsSection />
      <TerminalSection />
      <ContactSection />
      <Footer />
      <FloatingAI />
    </main>
  );
}
