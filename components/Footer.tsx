'use client';

import Link from 'next/link';

import { ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import FadeUp from './animations/FadeUp';
import MagneticButton from './MagneticButton';

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-slate-200
        bg-white
        pt-28
        pb-32
        w-full
        flex
        justify-center
      "
    >
      <div
        className="
          mx-auto
          max-w-7xl
          px-6
          lg:px-8
          w-full
          flex
          flex-col
          items-center
          justify-center
        "
      >
        {/* Kontainer luar penjamin posisi tengah murni */}
        <div className="w-full flex justify-center text-center">
          <FadeUp>
            <div className="text-center flex flex-col items-center justify-center">
              <span
                className="
                  inline-flex
                  rounded-full
                  border
                  border-blue-200
                  bg-blue-50
                  px-5
                  py-2
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.3em]
                  text-blue-600
                "
              >
                Available for Collaboration
              </span>

              <h2
                className="
                  mt-8
                  text-5xl
                  font-black
                  leading-tight
                  text-slate-900
                  md:text-6xl
                  text-center
                "
              >
                Let&apos;s Build
                <span
                  className="
                    block
                    bg-gradient-to-r
                    from-blue-600
                    via-cyan-500
                    to-indigo-500
                    bg-clip-text
                    text-transparent
                  "
                >
                  Something Great
                </span>
              </h2>

              <p
                className="
                  mx-auto
                  mt-8
                  max-w-3xl
                  text-lg
                  leading-9
                  text-slate-600
                  text-center
                "
              >
                I&apos;m always open to discussing new opportunities, exciting projects, or collaborations that create meaningful digital experiences.
              </p>
            </div>
          </FadeUp>
        </div>

        {/* ================= CTA ================= */}

        <div className="w-full flex justify-center">
          <FadeUp delay={0.2}>
            <div
              className="
                mt-16
                flex
                justify-center
              "
            >
              <MagneticButton>
                <Link
                  href="#contact"
                  className="
                    inline-flex
                    items-center
                    gap-3
                    rounded-full
                    bg-slate-900
                    px-8
                    py-4
                    text-lg
                    font-semibold
                    text-white
                    transition-all
                    duration-300
                    hover:bg-blue-600
                  "
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={20} />
                </Link>
              </MagneticButton>
            </div>
          </FadeUp>
        </div>

        {/* ================= Divider ================= */}

        <div className="w-full flex justify-center">
          <FadeUp delay={0.3}>
            <div
              className="
                mx-auto
                mt-20
                h-px
                w-full
                max-w-5xl
                bg-gradient-to-r
                from-transparent
                via-slate-300
                to-transparent
              "
            />
          </FadeUp>
        </div>
        <br />
        {/* ================= Social Links ================= */}

        <div className="w-full flex justify-center">
          <FadeUp delay={0.4}>
            <div
              className="
                mt-16
                flex
                items-center
                justify-center
                gap-5
              "
            >
              <Link
                href="https://github.com/rioanugerahkk"
                target="_blank"
                className="
                  group
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-300
                  hover:bg-blue-50
                  hover:shadow-xl
                "
              >
                <FaGithub
                  size={28}
                  className="
                    text-slate-700
                    transition-colors
                    duration-300
                    group-hover:text-blue-600
                  "
                />
              </Link>

              <Link
                href="https://www.linkedin.com/in/rio-anugerah-kusbianto-639b03291/"
                target="_blank"
                className="
                  group
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-300
                  hover:bg-blue-50
                  hover:shadow-xl
                "
              >
                <FaLinkedin
                  size={28}
                  className="
                    text-slate-700
                    transition-colors
                    duration-300
                    group-hover:text-blue-600
                  "
                />
              </Link>

              <Link
                href="mailto:rio.anugrah86@gmail.com"
                className="
                  group
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-300
                  hover:bg-blue-50
                  hover:shadow-xl
                "
              >
                <Mail
                  size={28}
                  className="
                    text-slate-700
                    transition-colors
                    duration-300
                    group-hover:text-blue-600
                  "
                />
              </Link>
            </div>
          </FadeUp>
        </div>
        <br />
        {/* ================= Bottom Footer (FadeUp dilepas agar langsung muncul) ================= */}
        <div className="w-full flex justify-center">
          <div
            className="
              mt-20
              flex
              flex-col
              items-center
              justify-between
              gap-6
              border-t
              border-slate-200
              pt-10
              text-center
              md:flex-row
              w-full
              max-w-7xl
            "
          >
            <p
              className="
                text-sm
                text-slate-500
              "
            >
              © {new Date().getFullYear()} Copyright by Rio Anugerah Kusbianto. All rights reserved.
            </p>

            <div
              className="
                flex
                flex-wrap
                items-center
                justify-center
                gap-3
              "
            >
              {['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'].map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border
                    border-slate-200
                    bg-slate-50
                    px-4
                    py-2
                    text-xs
                    font-medium
                    text-slate-600
                    transition-all
                    duration-300
                    hover:border-blue-300
                    hover:bg-blue-50
                    hover:text-blue-600
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
