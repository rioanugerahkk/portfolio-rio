'use client';

import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

import { useEffect, useState } from 'react';

export default function Cursor() {
  const shouldReduceMotion = useReducedMotion();
  const [isHidden, setIsHidden] = useState(true);

  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);

  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 320,
    damping: 28,
    mass: 0.45,
  });

  const springY = useSpring(mouseY, {
    stiffness: 320,
    damping: 28,
    mass: 0.45,
  });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (window.innerWidth < 1024) {
      return;
    }
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });

      setIsHidden(false);

      const target = e.target as HTMLElement;

      const interactive = target.closest(
        `
        a,
        button,
        input,
        textarea,
        select,
        [role="button"],
        .interactive,
        .cursor-hover,
        .group
        `,
      );

      setIsInteractive(Boolean(interactive));
    };

    const leave = () => {
      setIsHidden(true);
    };

    window.addEventListener('mousemove', move);

    document.addEventListener('mouseleave', leave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);

      document.removeEventListener('mouseleave', leave);
    };
  }, [shouldReduceMotion, mouseX, mouseY]);
  return (
    <>
      {/* ================= Outer Cursor ================= */}

      <motion.div
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[99999]
          hidden
          lg:block
        "
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isHidden ? 0 : isInteractive ? 1.8 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 280,
          damping: 22,
        }}
      >
        <div
          className={`
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            backdrop-blur-xl
            transition-all
            duration-300
            ${
              isInteractive
                ? `
                  h-16
                  w-16
                  border-blue-500/80
                  bg-blue-500/10
                  shadow-[0_0_40px_rgba(59,130,246,0.25)]
                `
                : `
                  h-10
                  w-10
                  border-slate-400/50
                  bg-white/10
                `
            }
          `}
        />
      </motion.div>

      {/* ================= Inner Dot ================= */}

      <motion.div
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[100000]
          hidden
          lg:block
        "
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          opacity: isHidden ? 0 : 1,
          scale: isHidden ? 0 : isInteractive ? 0.6 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
      >
        <div
          className={`
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            transition-all
            duration-300
            ${
              isInteractive
                ? `
                  h-3
                  w-3
                  bg-blue-600
                `
                : `
                  h-2.5
                  w-2.5
                  bg-slate-900
                `
            }
          `}
        />
      </motion.div>
      {/* ================= Hover Ring ================= */}

      <motion.div
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[99998]
          hidden
          lg:block
        "
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          opacity: isHidden ? 0 : isInteractive ? 1 : 0,
          scale: isHidden ? 0 : isInteractive ? 1 : 0.6,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 24,
        }}
      >
        <div
          className="
            -translate-x-1/2
            -translate-y-1/2
            h-24
            w-24
            rounded-full
            border
            border-blue-400/40
          "
        />
      </motion.div>

      {/* ================= Cursor Glow ================= */}

      <motion.div
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[99997]
          hidden
          lg:block
        "
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          opacity: isHidden ? 0 : isInteractive ? 0.22 : 0.1,
          scale: isHidden ? 0 : isInteractive ? 1.7 : 1,
        }}
        transition={{
          duration: 0.25,
        }}
      >
        <div
          className="
            -translate-x-1/2
            -translate-y-1/2
            h-28
            w-28
            rounded-full
            bg-blue-500
            blur-[40px]
          "
        />
      </motion.div>

      {/* ================= Floating Pulse ================= */}

      <motion.div
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[99996]
          hidden
          lg:block
        "
        style={{
          x: springX,
          y: springY,
        }}
        animate={{
          opacity: isHidden ? 0 : isInteractive ? 0.18 : 0,
          scale: isHidden ? 0 : isInteractive ? [1, 1.35, 1] : 1,
        }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div
          className="
            -translate-x-1/2
            -translate-y-1/2
            h-28
            w-28
            rounded-full
            border
            border-blue-500/30
          "
        />
      </motion.div>
    </>
  );
}
