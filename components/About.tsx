'use client';

import { motion } from 'framer-motion';
import { User, GraduationCap, Laptop, Brain, CheckCircle2, FolderGit2, Code2, Rocket, ArrowRight, Sparkles } from 'lucide-react';

import FadeUp from './animations/FadeUp';
import Stagger from './animations/Stagger';
import StaggerItem from './animations/StaggerItem';

const journey = [
  {
    icon: GraduationCap,
    title: 'Informatics Student',
    subtitle: 'ITENAS Bandung',
    description: 'Pursuing a Bachelor of Informatics, focusing on software engineering fundamentals, algorithms, and system design.',
  },
  {
    icon: Laptop,
    title: 'Software Engineer',
    subtitle: 'Web & Backend Specialist',
    description: 'Architecting and building scalable web applications with modern frameworks and clean code principles.',
  },
  {
    icon: Brain,
    title: 'AI & Intelligence Enthusiast',
    subtitle: 'Machine Learning & CV',
    description: 'Exploring Machine Learning models, Computer Vision, and integrating intelligent features into web ecosystems.',
  },
];

const expertise = ['Full Stack Web Dev', 'Laravel / PHP', 'Spring Boot / Java', 'React & Next.js', 'TypeScript', 'Quality Assurance', 'Machine Learning', 'RESTful APIs & DB Design'];

const highlights = [
  { number: '20+', label: 'Projects Completed' },
  { number: '10+', label: 'Tech Stack Mastered' },
  { number: '2', label: 'Internships' },
  { number: '100%', label: 'Continuous Growth' },
];

export default function About() {
  return (
    <section id="about" className="relative w-full overflow-hidden bg-slate-50/50 py-24 sm:py-32 flex flex-col items-center justify-center" aria-label="About Me Section">
      {/* Background Decorative Light Blobs */}
      <div className="aria-hidden:true pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="w-full max-w-7xl px-6 lg:px-8 flex flex-col items-center">
        {/* ================= HEADER ================= */}
        <FadeUp className="w-full flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/60 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 shadow-sm backdrop-blur-md">
            <User size={14} className="text-blue-600" />
            <span>About Me</span>
          </div>

          <h2 className="mt-8 max-w-3xl text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight sm:leading-tight">Building Modern, Scalable & Impactful Software Solutions</h2>

          <p className="mt-8 max-w-2xl text-center text-base sm:text-lg leading-relaxed text-slate-600">
            I am an Informatics student at ITENAS Bandung with a strong passion for Software Engineering, Quality Assurance, and AI. I specialize in crafting clean, high-performance web applications centered around user experience.
          </p>
        </FadeUp>

        {/* ================= BENTO / TWO-COLUMN LAYOUT ================= */}
        <div className="mt-24 grid w-full gap-16 lg:grid-cols-12 lg:items-start">
          {/* SISI KIRI: JOURNEY TIMELINE (7 cols) */}
          <FadeUp delay={0.15} className="w-full lg:col-span-7">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md">
                  <Sparkles size={20} />
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">My Academic & Career Journey</h3>
              </div>
              <br />
              {/* Timeline Container - DIUBAH MENJADI FLEX COL DENGAN GAP LEBIH BESAR (gap-6) */}
              <Stagger className="mt-8 w-full flex flex-col gap-6">
                {journey.map((item) => {
                  const Icon = item.icon;
                  return (
                    <StaggerItem key={item.title}>
                      <motion.article
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="group relative flex flex-col sm:flex-row items-center sm:items-start gap-6 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-lg text-center sm:text-left"
                      >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                          <Icon size={26} />
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                            <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                            <span className="text-xs font-semibold text-blue-600 sm:before:content-['•'] sm:before:mr-2 sm:before:text-slate-300">{item.subtitle}</span>
                          </div>
                          <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
                        </div>
                      </motion.article>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          </FadeUp>

          {/* SISI KANAN: CORE EXPERTISE (5 cols) */}
          <FadeUp delay={0.25} className="w-full lg:col-span-5">
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
                  <Code2 size={20} />
                </span>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">Core Expertise</h3>
              </div>

              <p className="mt-2 text-sm text-slate-600">Technologies and core skill sets I leverage to build robust digital products:</p>

              {/* Skills Badge Grid */}
              <div className="mt-8 grid w-full grid-cols-2 gap-4">
                {expertise.map((skill) => (
                  <motion.div
                    key={skill}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-center sm:justify-start gap-3 rounded-xl border border-slate-200/70 bg-white px-4 py-4 shadow-sm transition-all hover:border-indigo-300 hover:bg-indigo-50/30"
                  >
                    <CheckCircle2 size={18} className="shrink-0 text-indigo-600" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>

        {/* ================= HIGHLIGHTS STATS ================= */}
        <FadeUp delay={0.35} className="w-full">
          <div className="mt-28 w-full text-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600">Key Metrics</h3>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Numbers That Speak</p>

            <div className="mt-10 grid w-full grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
              {highlights.map((item) => (
                <motion.div key={item.label} whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="rounded-2xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition-all hover:border-blue-300 hover:shadow-md">
                  <p className="text-3xl sm:text-4xl font-extrabold text-blue-600">{item.number}</p>
                  <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeUp>
        <br />
        {/* ================= RECRUITER CTA BANNER ================= */}
        <FadeUp delay={0.45} className="w-full">
          <div className="mt-28 w-full overflow-hidden rounded-3xl bg-slate-900 p-8 sm:p-12 text-white shadow-xl relative">
            <div className="aria-hidden:true pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open for Opportunities
              </div>

              <div className="mt-6 flex items-center justify-center gap-2.5">
                <Rocket size={26} className="text-blue-400" />
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Currently Looking For</h3>
              </div>

              <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                I am actively seeking **Internship** or **Entry-Level positions** in Software Engineering, Full Stack Web Development, Backend Engineering, or Quality Assurance. Ready to contribute and grow!
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3.5 w-full">
                <div className="flex items-center gap-2 rounded-xl bg-slate-800/80 border border-slate-700/60 px-4 py-2.5 text-xs font-medium text-slate-200">
                  <FolderGit2 size={16} className="text-blue-400" />
                  <span>20+ Personal Projects</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-800/80 border border-slate-700/60 px-4 py-2.5 text-xs font-medium text-slate-200">
                  <Code2 size={16} className="text-indigo-400" />
                  <span>Modern Tech Stack</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-slate-800/80 border border-slate-700/60 px-4 py-2.5 text-xs font-medium text-slate-200">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <span>Ready to Collaborate</span>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-800/60 px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-800 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.25)] active:scale-95"
              >
                <span>Get In Touch</span>
                <ArrowRight size={16} className="text-blue-400 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </FadeUp>

        {/* ================= CLOSING QUOTE ================= */}
        <FadeUp delay={0.55} className="w-full">
          <figure className="mt-28 w-full flex flex-col items-center justify-center text-center">
            <blockquote className="max-w-3xl text-lg sm:text-2xl font-medium italic leading-relaxed text-slate-700">
              “I believe great software is built through continuous learning, collaboration, and writing clean, maintainable code that creates real value.”
            </blockquote>
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}
