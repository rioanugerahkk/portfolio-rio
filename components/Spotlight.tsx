'use client';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

import { useEffect } from 'react';

export default function Spotlight() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-500);

  const mouseY = useMotionValue(-500);

  const x = useSpring(mouseX, {
    stiffness: 140,
    damping: 25,
    mass: 0.8,
  });

  const y = useSpring(mouseY, {
    stiffness: 140,
    damping: 25,
    mass: 0.8,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;

    if (window.innerWidth < 1024) return;

    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);

      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', move);

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, [shouldReduceMotion, mouseX, mouseY]);

  return (
    <>
      <motion.div
        className="
pointer-events-none
fixed
inset-0
z-[1]
overflow-hidden
"
      >
        {/* Main Spotlight */}

        <motion.div
          className="
            absolute
            h-[420px]
            w-[420px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            blur-xl
          "
          style={{
            x,
            y,
            background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0.06) 35%, rgba(255,255,255,0) 75%)',
          }}
        />

        {/* Secondary Glow */}

        <motion.div
          className="
            absolute
            h-[180px]
            w-[1800px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            blur-xl
          "
          style={{
            x,
            y,
            background: 'radial-gradient(circle, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 70%)',
          }}
        />
      </motion.div>
    </>
  );
}
