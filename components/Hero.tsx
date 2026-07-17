'use client';

import MagneticButton from './MagneticButton';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { ArrowRight, Download, Sparkles, Mouse, Mail } from 'lucide-react';

import { FaGithub, FaLinkedin } from 'react-icons/fa';

const stats = [
  {
    value: '20+',
    title: 'Projects',
    subtitle: 'Completed',
  },
  {
    value: '10+',
    title: 'Technologies',
    subtitle: 'Mastered',
  },
  {
    value: '100%',
    title: 'Dedication',
    subtitle: 'To Quality',
  },
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-white pt-44 pb-28 min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 -z-20 pointer-events-none">
        <div
          className="
            absolute
            inset-0
            bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)]
            bg-[size:70px_70px]
            opacity-40
          "
        />

        <motion.div
          transition={{
            duration: 14,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
          className="
          interactive
            absolute
            -left-20
            top-20
            h-[420px]
            w-[420px]
            rounded-full
            bg-blue-500/15
            blur-[50px]
          "
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
          }}
          className="
          interactive
            absolute
            right-0
            bottom-0
            h-[520px]
            w-[520px]
            rounded-full
            bg-indigo-500/10
            blur-[80px]
          "
        />
      </div>

      {/* Main Container Rata Tengah Berdasarkan Max-W */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-20">
          {/* ================= LEFT CONTENT ================= */}
          <div className="w-full lg:max-w-2xl flex flex-col items-start text-centers z-10">
            {/* Premium Badge */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="mb-6 inline-flex"
            >
              <div className="flex items-center gap-3 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 shadow-sm">
                <Sparkles size={16} className="text-blue-600" />
                <span className="text-xs font-bold tracking-[0.15em] text-blue-700">AVAILABLE FOR INTERNSHIP</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="text-lg font-semibold text-slate-500"
            >
              I&apos;m
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="mt-1 text-5xl sm:text-6xl font-black leading-tight tracking-tight text-slate-900 xl:text-7xl"
            >
              Rio <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">Anugerah</span>
            </motion.h1>

            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="mt-6 text-2xl sm:text-3xl font-bold text-slate-800"
            >
              Full Stack Software Engineer
            </motion.h3>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
                delay: 0.6,
              }}
              className="mt-5 text-base sm:text-lg leading-8 text-slate-600 max-w-xl"
            >
              Passionate about building modern web applications, intelligent systems, and scalable software solutions using Laravel, Spring Boot, React, Next.js, Machine Learning, and Computer Vision.
            </motion.p>
            <br />
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <MagneticButton>
                <Link
                  href="#contact"
                  className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  Let&apos;s Talk
                  <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/rio_anugerah_kusbianto-resume.pdf"
                  target="_blank"
                  className="group flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-700 transition-all duration-300 hover:border-blue-600 hover:text-blue-600"
                >
                  Download CV
                  <Download size={18} className="transition-transform duration-300 group-hover:translate-y-1" />
                </Link>
              </MagneticButton>
            </motion.div>
            <br />
            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="mt-10 flex gap-4"
            >
              {[
                { href: 'https://github.com/rioanugerahkk', icon: <FaGithub size={22} /> },
                { href: 'https://linkedin.com', icon: <FaLinkedin size={22} /> },
                { href: 'mailto:rio.anugerah86@gmail.com', icon: <Mail size={20} /> },
              ].map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  target={social.href.startsWith('mailto') ? undefined : '_blank'}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-blue-600 hover:text-blue-600 text-slate-600"
                >
                  {social.icon}
                </Link>
              ))}
            </motion.div>
            <br />
            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
                delay: 1.2,
              }}
              className="mt-12 grid grid-cols-3 gap-6 sm:gap-10 border-t border-slate-100 pt-8 w-full"
            >
              {stats.map((item) => (
                <div key={item.title}>
                  <h3 className="text-3xl sm:text-4xl font-black text-slate-900">{item.value}</h3>
                  <p className="mt-1 text-sm font-semibold text-slate-700">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.subtitle}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ================= RIGHT IMAGE CARD ================= */}
          <div className="relative flex flex-1 justify-center lg:justify-end w-full">
            {/* Background Glow */}
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
              }}
              className="absolute top-12 h-[450px] w-[450px] rounded-full bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-cyan-500/20 blur-[70px]"
            />

            {/* Profile Frame */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.7,
                ease: 'easeOut',
              }}
              className="relative z-10 layout-image-wrapper"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="relative overflow-hidden rounded-[38px] border border-white/80 bg-white/60 p-6 shadow-[0_30px_70px_rgba(37,99,235,0.12)] backdrop-blur-xl"
              >
                {/* Available Status */}
                <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 z-20 shadow-sm border border-emerald-100">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Available
                </div>

                {/* Wrapper Image */}
                <div className="relative h-[420px] w-[320px] sm:h-[460px] sm:w-[360px] mx-auto">
                  <Image
                    src="/images/profile/rio-profile.png"
                    alt="Rio Anugerah"
                    fill
                    priority
                    quality={90}
                    placeholder="empty"
                    fetchPriority="high"
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-contain drop-shadow-[0_20px_50px_rgba(37,99,235,0.25)]"
                  />
                </div>
              </motion.div>

              {/* Floating Badges dengan Koordinat yang Diperhalus */}
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-10 top-20 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl z-20">
                <p className="text-2xl font-black text-blue-600">2+</p>
                <p className="text-xs font-bold text-slate-700">Internship</p>
                <p className="text-[10px] text-slate-400">Experience</p>
              </motion.div>

              <motion.div animate={{ y: [0, 4, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-8 bottom-24 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl z-20">
                <p className="text-2xl font-black text-indigo-600">10+</p>
                <p className="text-xs font-bold text-slate-700">Technologies</p>
                <p className="text-[10px] text-slate-400">Laravel • React • Spring</p>
              </motion.div>

              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute left-6 -bottom-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xl z-20"
              >
                🚀 20+ Projects Completed
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.6 }} className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Scroll Down</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="flex h-10 w-6 items-center justify-center rounded-full border border-slate-300">
          <Mouse size={14} className="text-blue-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
