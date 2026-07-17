'use client';

import { motion, useReducedMotion } from 'framer-motion';

const blobs = [
  {
    size: 360,
    top: '-8%',
    left: '-10%',
    color: 'bg-blue-400/15',
    duration: 32,
  },
  {
    size: 300,
    top: '20%',
    right: '-8%',
    color: 'bg-cyan-300/15',
    duration: 38,
  },
  {
    size: 340,
    bottom: '-12%',
    left: '25%',
    color: 'bg-indigo-300/10',
    duration: 42,
  },
];

export default function FloatingBackground() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div
      className="
        pointer-events-none
        fixed
        inset-0
        -z-10
        overflow-hidden
      "
    >
      {blobs.map((blob, index) => (
        <motion.div
          key={index}
          className={`
            absolute
            rounded-full
            blur-[70px]
            ${blob.color}
          `}
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            bottom: blob.bottom,
            willChange: 'transform',
          }}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 18, -12, 0],
                  y: [0, -14, 10, 0],
                  scale: [1, 1.03, 1],
                }
          }
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
        />
      ))}
      {/* ================= Gradient Overlay ================= */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-white/20
          via-transparent
          to-white/30
        "
      />

      {/* ================= Noise Texture ================= */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.01]
          mix-blend-soft-light
        "
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(0,0,0,0.08) 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, rgba(0,0,0,0.08) 1px, transparent 1px)
          `,
          backgroundSize: '28px 28px',
        }}
      />

      {/* ================= Soft Vignette ================= */}

      <div
        className="
          absolute
          inset-0
        "
        style={{
          background: 'radial-gradient(circle at center, transparent 45%, rgba(255,255,255,0.18) 100%)',
        }}
      />
    </div>
  );
}
