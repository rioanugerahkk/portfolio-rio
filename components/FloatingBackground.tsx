'use client';

import { motion } from 'framer-motion';

const blobs = [
  {
    size: 520,
    top: '-8%',
    left: '-10%',
    color: 'bg-blue-400/15',
    duration: 30,
  },
  {
    size: 420,
    top: '20%',
    right: '-8%',
    color: 'bg-cyan-300/15',
    duration: 38,
  },
  {
    size: 480,
    bottom: '-12%',
    left: '25%',
    color: 'bg-indigo-300/10',
    duration: 42,
  },
];

export default function FloatingBackground() {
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
            blur-[120px]
            ${blob.color}
          `}
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            bottom: blob.bottom,
          }}
          animate={{
            x: [0, 60, -40, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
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
          opacity-[0.025]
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
