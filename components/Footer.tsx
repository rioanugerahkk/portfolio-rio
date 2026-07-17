'use client';

import Link from 'next/link';

import { motion } from 'framer-motion';

import { ArrowUp, Heart, Mail } from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

import FadeUp from './animations/FadeUp';

const quickLinks = [
  {
    title: 'Home',
    href: '#home',
  },
  {
    title: 'About',
    href: '#about',
  },
  {
    title: 'Tech Stack',
    href: '#tech-stack',
  },
  {
    title: 'Experience',
    href: '#experience',
  },
  {
    title: 'Projects',
    href: '#projects',
  },
  {
    title: 'Contact',
    href: '#contact',
  },
];

const socialLinks = [
  {
    title: 'GitHub',
    href: 'https://github.com/rioanugerahkk',
    icon: FaGithub,
  },
  {
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rio-anugerah-kusbianto-639b03291/',
    icon: FaLinkedin,
  },
  {
    title: 'Email',
    href: 'mailto:rio.anugerah86@gmail.com',
    icon: Mail,
  },
];

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-slate-200
        bg-slate-950
        text-white
      "
    >
      {/* ================= Background ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[500px]
            w-[500px]
            -translate-x-1/2
            rounded-full
            bg-blue-600/10
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            right-0
            bottom-0
            h-[400px]
            w-[400px]
            rounded-full
            bg-indigo-500/10
            blur-[120px]
          "
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <FadeUp>
          <div
            className="
              grid
              gap-14
              py-20
              lg:grid-cols-[1.4fr_1fr_1fr]
            "
          >
            {/* ================= BRAND ================= */}

            <div>
              <motion.div
                whileHover={{
                  scale: 1.03,
                }}
                className="
                  inline-flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-blue-600
                  via-indigo-600
                  to-cyan-500
                  text-2xl
                  font-black
                  shadow-xl
                "
              >
                RA
              </motion.div>

              <h2
                className="
                  mt-6
                  text-3xl
                  font-black
                  tracking-tight
                "
              >
                Rio Anugerah
              </h2>

              <p
                className="
                  mt-4
                  max-w-md
                  leading-8
                  text-slate-400
                "
              >
                Full Stack Software Engineer passionate about building scalable web applications, modern user interfaces, and intelligent software solutions using Laravel, Spring Boot, React, Next.js, Machine Learning, and Quality
                Assurance.
              </p>
            </div>
            {/* ================= QUICK LINKS ================= */}

            <div>
              <h3
                className="
                  text-lg
                  font-bold
                  text-white
                "
              >
                Quick Links
              </h3>

              <div className="mt-6 flex flex-col gap-4">
                {quickLinks.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="
                      group
                      inline-flex
                      items-center
                      gap-3
                      text-slate-400
                      transition-all
                      duration-300
                      hover:text-blue-400
                    "
                  >
                    <span
                      className="
                        h-1.5
                        w-1.5
                        rounded-full
                        bg-slate-600
                        transition-all
                        duration-300
                        group-hover:bg-blue-500
                      "
                    />

                    <span
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    >
                      {item.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            {/* ================= CONNECT ================= */}

            <div>
              <h3
                className="
                  text-lg
                  font-bold
                  text-white
                "
              >
                Connect With Me
              </h3>

              <p
                className="
                  mt-4
                  leading-7
                  text-slate-400
                "
              >
                Feel free to connect through my professional networks or send me an email.
              </p>

              {/* Social */}

              <div className="mt-8 flex gap-4">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      whileHover={{
                        y: -5,
                        scale: 1.05,
                      }}
                      whileTap={{
                        scale: 0.95,
                      }}
                    >
                      <Link
                        href={item.href}
                        target={item.href.startsWith('mailto') ? undefined : '_blank'}
                        aria-label={item.title}
                        className="
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-2xl
                          border
                          border-slate-700
                          bg-slate-900
                          text-slate-300
                          transition-all
                          duration-300
                          hover:border-blue-500
                          hover:bg-blue-600
                          hover:text-white
                        "
                      >
                        <Icon size={22} />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Back To Top */}

              <motion.div
                whileHover={{
                  y: -3,
                }}
                className="mt-10"
              >
                <Link
                  href="#home"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-600
                    px-6
                    py-4
                    font-semibold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:shadow-blue-500/30
                  "
                >
                  Back To Top
                  <ArrowUp
                    size={18}
                    className="
                      transition-transform
                      duration-300
                      group-hover:-translate-y-1
                    "
                  />
                </Link>
              </motion.div>
            </div>
          </div>
        </FadeUp>
        {/* ================= Bottom Bar ================= */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between
            gap-5
            border-t
            border-slate-800
            py-8
            text-center
            lg:flex-row
          "
        >
          <p
            className="
              flex
              flex-wrap
              items-center
              justify-center
              gap-2
              text-sm
              text-slate-500
            "
          >
            © {new Date().getFullYear()} Rio Anugerah Kusbianto.
            <span>Made with</span>
            <Heart
              size={15}
              className="
                fill-red-500
                text-red-500
              "
            />
            <span>using Next.js, TypeScript & Tailwind CSS.</span>
          </p>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Designed & Developed by
            <span
              className="
                ml-2
                font-semibold
                text-white
              "
            >
              Rio Anugerah Kusbianto
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
