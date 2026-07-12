'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          onClick={scrollTop}
          initial={{
            opacity: 0,
            scale: 0.8,
            y: 30,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.8,
            y: 30,
          }}
          transition={{
            duration: 0.25,
          }}
          whileHover={{
            y: -6,
            scale: 1.08,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            fixed
            bottom-8
            right-8
            z-[999]
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-full
            border
            border-white/30
            bg-white/90
            text-blue-600
            shadow-[0_15px_40px_rgba(37,99,235,0.25)]
            backdrop-blur-xl
            transition-all
          "
        >
          <ChevronUp size={24} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
