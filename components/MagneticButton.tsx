'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';

import { ReactNode, useRef } from 'react';

interface MagneticButtonProps {
  children: ReactNode;

  className?: string;

  strength?: number;

  onClick?: () => void;
}

export default function MagneticButton({
  children,

  className = '',

  strength = 0.35,

  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);

  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 260,
    damping: 18,
    mass: 0.35,
  });

  const springY = useSpring(y, {
    stiffness: 260,
    damping: 18,
    mass: 0.35,
  });
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const offsetX = e.clientX - rect.left - width / 2;

    const offsetY = e.clientY - rect.top - height / 2;

    x.set(offsetX * strength);

    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);

    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        x: springX,
        y: springY,
      }}
      whileHover={{
        scale: 1.04,
      }}
      whileTap={{
        scale: 0.96,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 20,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        animate={{
          boxShadow: ['0 0 0 rgba(59,130,246,0)', '0 12px 30px rgba(59,130,246,0.15)', '0 0 0 rgba(59,130,246,0)'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
