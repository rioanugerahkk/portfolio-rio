'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ReactNode } from 'react';

interface CardGlowProps {
  children: ReactNode;
  className?: string;
}

export default function CardGlow({ children, className = '' }: CardGlowProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 220,
    damping: 22,
  });

  const y = useSpring(mouseY, {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div className={`relative overflow-hidden rounded-[32px] ${className}`} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {/* Glow Layer */}

      <motion.div
        className="
          pointer-events-none
          absolute
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-3xl
        "
        style={{
          left: x,
          top: y,
          width: 240,
          height: 240,
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(59,130,246,0) 75%)',
        }}
      />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
