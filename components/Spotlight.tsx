'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';

import { useEffect } from 'react';

export default function Spotlight() {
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
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);

      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', move);

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, [mouseX, mouseY]);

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
            h-[550px]
            w-[550px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            blur-3xl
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
            h-[260px]
            w-[260px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            blur-2xl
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
