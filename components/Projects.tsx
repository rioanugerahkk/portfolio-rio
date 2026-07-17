'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, FolderOpen, Layers3, Code2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

import FadeUp from './animations/FadeUp';

type Category = 'all' | 'web' | 'ai' | 'game';

interface Project {
  id: number;
  title: string;
  category: Category;
  image: string;
  badge: string;
  description: string;
  longDescription: string;
  technologies: string[];
  github: string;
  featured?: boolean;
}

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'Artificial Intelligence' },
  { id: 'game', label: 'Game' },
] as const;

const projects: Project[] = [
  {
    id: 1,
    featured: true,
    title: 'FastPay',
    category: 'web',
    badge: 'Web Development',
    image: '/images/projects/fastpay.png',
    description: 'Digital payment platform built with Laravel featuring wallet management, QRIS payments, secure authentication, and transaction history.',
    longDescription:
      'FastPay is a modern financial web application focused on digital payment solutions. The system provides wallet management, QRIS payment integration, transaction history, authentication, and responsive dashboard built using Laravel ecosystem.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    github: 'https://github.com/rioanugerahkk',
  },
  {
    id: 2,
    title: 'ATCS Traffic Analyzer',
    category: 'ai',
    badge: 'Artificial Intelligence',
    image: '/images/projects/traffic-analysis.png',
    description: 'Computer vision application utilizing YOLOv5 to detect vehicles and estimate traffic density from Bandung ATCS surveillance.',
    longDescription: 'AI-powered traffic analysis platform that performs real-time vehicle detection, counting, waiting time estimation, and visualization using YOLOv5, OpenCV, and Python.',
    technologies: ['Python', 'YOLOv5', 'OpenCV', 'Computer Vision'],
    github: 'https://github.com/rioanugerahkk',
  },
  {
    id: 3,
    title: 'Interactive Multimedia Learning',
    category: 'web',
    badge: 'Interactive Multimedia',
    image: '/images/projects/multimedia-video.png',
    description: 'Interactive educational media combining animation, quizzes, audio, and visual content to enhance user engagement.',
    longDescription: 'An educational multimedia platform designed to improve learning experiences through interactive storytelling, animations, assessments, and rich media content.',
    technologies: ['Adobe Animate', 'ActionScript', 'UI Design', 'Multimedia'],
    github: 'https://github.com/rioanugerahkk',
  },
  {
    id: 4,
    title: 'Clash Racers',
    category: 'game',
    badge: 'Game Development',
    image: '/images/projects/clash-racers.png',
    description: '3D racing game created with Unity featuring AI opponents, competitive gameplay, and immersive racing mechanics.',
    longDescription: 'Clash Racers is a Unity-based racing game featuring intelligent AI enemies, multiple tracks, responsive controls, power-ups, and optimized gameplay.',
    technologies: ['Unity', 'C#', 'Game Development', '3D'],
    github: 'https://github.com/rioanugerahkk',
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

        <span className="absolute left-5 top-5 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-md">{project.badge}</span>

        {project.featured && (
          <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-blue-700 backdrop-blur shadow-md">
            <Sparkles size={13} />
            Featured
          </div>
        )}
      </div>

      <div className="flex w-full flex-1 flex-col items-center justify-between p-8 text-center">
        <div className="flex w-full flex-col items-center">
          <h3 className="text-2xl font-black tracking-tight text-slate-900">{project.title}</h3>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">{project.description}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex w-full justify-center border-t border-slate-100 pt-6">
          <Link
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View GitHub repository for ${project.title}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-blue-600 hover:shadow-blue-500/20"
          >
            <FaGithub size={18} />
            View Repository
          </Link>
        </div>
      </div>
    </article>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <section className="mx-auto w-full max-w-5xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-xl shadow-slate-200/50">
      <div className="flex flex-col items-center lg:flex-row">
        {/* Gambar Banner */}
        <div className="relative aspect-[16/10] w-full shrink-0 bg-slate-100 lg:w-1/2">
          <Image src={project.image} alt={project.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

          <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-blue-700 backdrop-blur shadow-lg">
            <Sparkles size={15} />
            Featured Highlight
          </div>
        </div>

        {/* Info Detail Featured Project */}
        <div className="flex w-full flex-col items-center justify-center p-8 text-center sm:p-10 lg:w-1/2 lg:p-12">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-blue-700">{project.badge}</span>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">{project.title}</h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{project.longDescription}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 grid w-full grid-cols-3 gap-2 border-y border-slate-100 py-5 text-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Role</p>
              <p className="mt-1 text-xs font-bold text-slate-900 sm:text-sm">Full Stack</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</p>
              <p className="mt-1 text-xs font-bold text-emerald-600 sm:text-sm">Completed</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Year</p>
              <p className="mt-1 text-xs font-bold text-slate-900 sm:text-sm">2025</p>
            </div>
          </div>

          <div className="mt-8 flex w-full justify-center">
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-2xl bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-blue-600 hover:scale-105"
            >
              <FaGithub size={18} />
              View Source Code
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const featuredProject = useMemo(() => projects.find((project) => project.featured), []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') {
      return projects.filter((project) => !project.featured);
    }

    return projects.filter((project) => project.category === activeCategory && !project.featured);
  }, [activeCategory]);

  return (
    <section id="projects" className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-white py-28 scroll-mt-28">
      {/* Background Gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex justify-center">
        <div className="absolute top-0 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[140px]" />
        <div className="absolute bottom-0 h-[400px] w-[400px] rounded-full bg-indigo-100/40 blur-[140px]" />
      </div>

      {/* Main Container */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp className="w-full">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              <FolderOpen size={15} />
              Featured Works
            </div>

            <h2 className="mt-8 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Selected <span className="text-blue-600">Projects</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              A curated collection of software engineering, artificial intelligence, multimedia, and web development projects built with focus on UX and performance.
            </p>
          </div>
        </FadeUp>

        {/* Featured Project Banner */}
        {featuredProject && (
          <div className="mt-16 flex w-full justify-center sm:mt-20">
            <FeaturedProject project={featuredProject} />
          </div>
        )}

        {/* Filter Navigation Tabs */}
        <FadeUp delay={0.15} className="mt-20 w-full">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => {
              const active = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    active ? 'scale-105 bg-blue-600 text-white shadow-lg shadow-blue-500/25' : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* FIX SOLUSI UTAMA: Grid Container dengan AnimatePresence di Luar & Minimum Height */}
        <div className="mt-14 w-full min-h-[425px]">
          <AnimatePresence mode="wait">
            <motion.div key={activeCategory} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="grid w-full gap-10 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Metrics Grid (Diisolasi dengan clear-both & mt-28) */}
        <div className="mb-15 w-full clear-both">
          <FadeUp delay={0.25} className="w-full">
            <div className="grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: FolderOpen, value: '20+', label: 'Projects Built' },
                { icon: Layers3, value: '10+', label: 'Technologies' },
                { icon: Code2, value: '100%', label: 'Dedication' },
                { icon: Sparkles, value: '∞', label: 'Learning Mindset' },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm transition-all hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                      <Icon size={28} className="text-blue-600" />
                    </div>

                    <h3 className="mt-6 text-4xl font-black text-slate-900">{item.value}</h3>

                    <p className="mt-2 text-sm font-semibold text-slate-500">{item.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </FadeUp>
        </div>
        <br />
        {/* CTA Callout Banner (Lega dengan mt-28 & mb-10) */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mt-24 w-full flex justify-center">
          <div className="relative overflow-hidden flex w-full max-w-5xl flex-col items-center justify-center rounded-[36px] border border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-16 text-center text-white shadow-2xl shadow-indigo-950/30 sm:px-14">
            {/* Background Glow Premium Ornaments */}
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-blue-500/20 blur-[90px]" />
            <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-[90px]" />

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400 backdrop-blur-md">
                <Sparkles size={14} />
                Let&apos;s Connect
              </span>

              <h2 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">Interested in Working Together?</h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">I&apos;m always open to discussing new engineering projects, web design ideas, or technical opportunities.</p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-500 hover:shadow-blue-500/50 hover:scale-105"
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  href="https://github.com/rioanugerahkk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-slate-700 bg-slate-800/60 px-8 py-4 font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                >
                  <FaGithub size={18} />
                  GitHub
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
