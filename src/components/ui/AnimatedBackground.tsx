"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const isDark = theme === "dark";

    const particleColors = isDark
      ? ["rgba(59,130,246,", "rgba(6,182,212,", "rgba(34,197,94,"]
      : ["rgba(37,99,235,",  "rgba(8,145,178,", "rgba(22,163,74,"];

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

    interface Particle {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string; pulse: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.15,
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const gridAlpha = isDark ? 0.04 : 0.05;
    const lineConnectAlpha = isDark ? 0.12 : 0.08;
    const mouseGlowAlpha = isDark ? 0.04 : 0.03;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height);
        ctx.strokeStyle = isDark ? `rgba(59,130,246,${gridAlpha})` : `rgba(37,99,235,${gridAlpha})`;
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y);
        ctx.strokeStyle = isDark ? `rgba(59,130,246,${gridAlpha})` : `rgba(37,99,235,${gridAlpha})`;
        ctx.stroke();
      }

      // Mouse glow
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
      grad.addColorStop(0, isDark ? `rgba(59,130,246,${mouseGlowAlpha})` : `rgba(37,99,235,${mouseGlowAlpha})`);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Particles + connections
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.pulse += 0.02;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        const op = Math.min(1, p.opacity + Math.sin(p.pulse) * 0.12);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + op + ")";
        ctx.fill();

        particles.forEach((p2, j) => {
          if (i >= j) return;
          const dx = p.x - p2.x, dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isDark
              ? `rgba(59,130,246,${(1 - dist / 110) * lineConnectAlpha})`
              : `rgba(37,99,235,${(1 - dist / 110) * lineConnectAlpha})`;
            ctx.lineWidth = 0.5; ctx.stroke();
          }
        });
      });

      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(animFrame); window.removeEventListener("resize", resize); };
  }, [theme]);

  return (
    <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: theme === "dark" ? 0.8 : 0.5 }} />
  );
}
