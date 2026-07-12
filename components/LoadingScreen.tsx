'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  children: React.ReactNode;
}

export default function LoadingScreen({ children }: LoadingScreenProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            className="
              fixed
              inset-0
              z-[99999]
              flex
              items-center
              justify-center
              overflow-hidden
              bg-white
            "
            initial={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            {/* Background */}

            <div className="absolute inset-0">
              <div
                className="
                  absolute
                  left-0
                  top-0
                  h-[400px]
                  w-[400px]
                  rounded-full
                  bg-blue-500/10
                  blur-[140px]
                "
              />

              <div
                className="
                  absolute
                  bottom-0
                  right-0
                  h-[420px]
                  w-[420px]
                  rounded-full
                  bg-indigo-500/10
                  blur-[160px]
                "
              />
            </div>

            <div
              className="
                relative
                text-center
              "
            >
              {/* ================= Logo ================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.75,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex justify-center"
              >
                <div
                  className="
                  flex
                  h-28
                  w-28
                  items-center
                  justify-center
                  rounded-[32px]
                  bg-gradient-to-br
                  from-blue-600
                  via-indigo-600
                  to-purple-600
                  text-5xl
                  font-black
                  text-white
                  shadow-2xl
                "
                >
                  RA
                </div>
              </motion.div>

              {/* ================= Name ================= */}

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.25,
                  duration: 0.6,
                }}
                className="
                mt-10
                text-5xl
                font-black
                tracking-tight
                text-slate-900
              "
              >
                Rio Anugerah
              </motion.h1>

              {/* ================= Subtitle ================= */}

              <motion.p
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.45,
                  duration: 0.6,
                }}
                className="
                mt-4
                text-xl
                font-medium
                tracking-wide
                text-slate-500
              "
              >
                Software Engineer
              </motion.p>

              {/* ================= Description ================= */}

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 0.7,
                  duration: 0.7,
                }}
                className="
                mx-auto
                mt-8
                max-w-lg
                text-base
                leading-8
                text-slate-500
              "
              >
                Crafting modern web experiences with clean code, intuitive interfaces, and scalable software solutions.
              </motion.p>
              {/* ================= Progress ================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.95,
                  duration: 0.6,
                }}
                className="
                mx-auto
                mt-14
                w-[320px]
                max-w-full
              "
              >
                <div
                  className="
                  flex
                  items-center
                  justify-between
                  text-sm
                  font-semibold
                  text-slate-500
                "
                >
                  <span>Loading Portfolio...</span>

                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: 1.1,
                      duration: 0.4,
                    }}
                  >
                    100%
                  </motion.span>
                </div>

                {/* Track */}

                <div
                  className="
                  mt-4
                  h-2
                  overflow-hidden
                  rounded-full
                  bg-slate-200
                "
                >
                  {/* Fill */}

                  <motion.div
                    className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-blue-600
                    via-indigo-600
                    to-purple-600
                  "
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: '100%',
                    }}
                    transition={{
                      duration: 1.5,
                      ease: 'easeInOut',
                    }}
                  />
                </div>
              </motion.div>

              {/* ================= Pulse Dots ================= */}

              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 1.15,
                }}
                className="
                mt-12
                flex
                justify-center
                gap-3
              "
              >
                {[0, 1, 2].map((item) => (
                  <motion.div
                    key={item}
                    className="
                    h-3
                    w-3
                    rounded-full
                    bg-blue-600
                  "
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      delay: item * 0.2,
                    }}
                  />
                ))}
              </motion.div>

              {/* ================= Footer ================= */}

              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  delay: 1.3,
                }}
                className="
                mt-10
                text-sm
                tracking-[0.25em]
                uppercase
                text-slate-400
              "
              >
                Please wait...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!loading && (
          <motion.div
            key="page"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
