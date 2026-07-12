'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

import { ArrowUpRight, Menu, Sparkles, X } from 'lucide-react';

const navigation = [
  {
    id: 'home',
    label: 'Home',
    href: '#home',
  },
  {
    id: 'about',
    label: 'About',
    href: '#about',
  },
  {
    id: 'tech',
    label: 'Tech Stack',
    href: '#tech',
  },
  {
    id: 'experience',
    label: 'Experience',
    href: '#experience',
  },
  {
    id: 'projects',
    label: 'Projects',
    href: '#projects',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#contact',
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let current = 'home';

      navigation.forEach((item) => {
        const section = document.getElementById(item.id);

        if (!section) return;

        const top = section.offsetTop - 160;

        if (window.scrollY >= top) {
          current = item.id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);

    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav className={`transition-all duration-500 ${scrolled ? 'border-b border-slate-200/60 bg-white/80 shadow-xl backdrop-blur-2xl' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-28 max-w-[1500px] items-center justify-between px-10 xl:px-16">
          {/* ================= LEFT ================= */}

          <Link href="#home" className="flex shrink-0 items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 text-2xl font-black text-white shadow-xl">RA</div>

            <div>
              <h2 className="text-[28px] font-black tracking-tight text-slate-900">Rio Anugerah</h2>

              <div className="mt-1 flex items-center gap-2">
                <Sparkles size={16} className="text-blue-600" />

                <span className="text-[15px] font-medium text-slate-500">Software Engineer</span>
              </div>
            </div>
          </Link>

          {/* ================= CENTER ================= */}

          <div className="hidden flex-1 items-center justify-center lg:flex">
            <div className="flex items-center gap-5">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`
                    relative
                    overflow-hidden
                    rounded-full
                    px-6
                    py-3
                    text-[19px]
                    font-semibold
                    transition-all
                    duration-300

                    ${activeSection === item.id ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}
                  `}
                >
                  {item.label}

                  {activeSection === item.id && (
                    <motion.div
                      layoutId="navbar-active"
                      transition={{
                        type: 'spring',
                        stiffness: 450,
                        damping: 35,
                      }}
                      className="
                        absolute
                        bottom-0
                        left-1/2
                        h-1
                        w-8
                        -translate-x-1/2
                        rounded-full
                        bg-blue-600
                      "
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* ================= RIGHT ================= */}

          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="#contact"
              className="
                group
                inline-flex
                items-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-blue-600
                to-indigo-600
                px-10
                py-5
                text-[18px]
                font-semibold
                text-white
                shadow-xl
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-2xl
              "
            >
              Let&apos;s Talk
              <ArrowUpRight
                size={22}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </Link>
          </div>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-slate-200
              bg-white
              shadow-lg
              transition-all
              duration-300
              hover:border-blue-600
              hover:text-blue-600
              lg:hidden
            "
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{
                    rotate: -90,
                    opacity: 0,
                  }}
                  animate={{
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: 90,
                    opacity: 0,
                  }}
                >
                  <X size={28} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{
                    rotate: 90,
                    opacity: 0,
                  }}
                  animate={{
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: -90,
                    opacity: 0,
                  }}
                >
                  <Menu size={28} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -25,
              }}
              transition={{
                duration: 0.25,
              }}
              className="
                border-t
                border-slate-200
                bg-white/95
                backdrop-blur-2xl
                lg:hidden
              "
            >
              <div className="space-y-4 px-8 py-8">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.06,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`
                        flex
                        items-center
                        justify-between
                        rounded-2xl
                        px-6
                        py-5
                        text-lg
                        font-semibold
                        transition-all
                        duration-300

                        ${activeSection === item.id ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'}
                      `}
                    >
                      <span>{item.label}</span>

                      <ArrowUpRight size={20} className={`transition-transform duration-300 ${activeSection === item.id ? 'text-white' : 'text-slate-400'}`} />
                    </Link>
                  </motion.div>
                ))}

                {/* Divider */}

                <div className="my-4 h-px w-full bg-slate-200" />

                {/* Mobile CTA */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.35,
                  }}
                >
                  <Link
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="
                      group
                      flex
                      w-full
                      items-center
                      justify-center
                      gap-3
                      rounded-2xl
                      bg-gradient-to-r
                      from-blue-600
                      to-indigo-600
                      px-6
                      py-5
                      text-lg
                      font-semibold
                      text-white
                      shadow-xl
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:shadow-2xl
                    "
                  >
                    Let&apos;s Talk
                    <ArrowUpRight
                      size={20}
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                      "
                    />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
