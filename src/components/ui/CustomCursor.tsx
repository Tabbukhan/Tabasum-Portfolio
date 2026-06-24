"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let fx = 0, fy = 0, cx = 0, cy = 0;
    let raf: number;

    const move = (e: MouseEvent) => { cx = e.clientX; cy = e.clientY; };
    
    const animate = () => {
      fx += (cx - fx) * 0.15;
      fy += (cy - fy) * 0.15;
      cursor.style.left = cx - 6 + "px";
      cursor.style.top = cy - 6 + "px";
      follower.style.left = fx - 16 + "px";
      follower.style.top = fy - 16 + "px";
      raf = requestAnimationFrame(animate);
    };

    const onEnter = () => document.body.classList.add("cursor-expand");
    const onLeave = () => document.body.classList.remove("cursor-expand");

    window.addEventListener("mousemove", move);
    document.querySelectorAll("a, button, [data-hover]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    animate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("mousemove", move); };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}
