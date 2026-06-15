"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

export function MouseGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const background = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.08), transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background }}
      onMouseMove={handleMouseMove}
      aria-hidden="true"
    />
  );
}
