'use client';

import Image from 'next/image';
import FadeUp from './animations/FadeUp';

import { FolderCode, Globe, BrainCircuit, Wrench, Smartphone, ExternalLink, Code2, Rocket, Star, Users } from 'lucide-react';

import { FaGithub } from 'react-icons/fa';

const filters = [
  {
    label: 'All Projects',
    icon: FolderCode,
    active: true,
  },
  {
    label: 'Web Development',
    icon: Globe,
    active: false,
  },
  {
    label: 'AI / Machine Learning',
    icon: BrainCircuit,
    active: false,
  },
  {
    label: 'Tools & Utilities',
    icon: Wrench,
    active: false,
  },
  {
    label: 'Mobile',
    icon: Smartphone,
    active: false,
  },
];

const projects = [
  {
    title: 'FastPay',
    category: 'Web Development',
    image: '/images/projects/fastpay.png',
    badgeColor: 'bg-blue-600',
    floatingColor: 'bg-blue-100',
    floatingIcon: Globe,
    description: 'A modern digital payment web application developed with Laravel. Features include user authentication, QRIS payment, wallet management, transaction history, and secure financial operations.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    github: 'https://github.com/rioanugerahkk',
    demo: '#',
  },
  {
    title: 'ATCS Traffic Analyzer',
    category: 'Artificial Intelligence',
    image: '/images/projects/traffic-analysis.png',
    badgeColor: 'bg-purple-600',
    floatingColor: 'bg-purple-100',
    floatingIcon: BrainCircuit,
    description: 'An intelligent traffic analysis system using YOLOv5 for vehicle detection and traffic density estimation from Bandung ATCS surveillance videos.',
    technologies: ['Python', 'YOLOv5', 'OpenCV', 'Computer Vision'],
    github: 'https://github.com/rioanugerahkk',
    demo: '#',
  },
  {
    title: 'Interactive Multimedia Learning',
    category: 'Interactive Multimedia',
    image: '/images/projects/multimedia-video.png',
    badgeColor: 'bg-green-600',
    floatingColor: 'bg-green-100',
    floatingIcon: Rocket,
    description: 'An interactive multimedia learning application combining animation, audio, video, quizzes, and educational content to improve learning experiences.',
    technologies: ['Adobe Animate', 'ActionScript', 'Multimedia', 'UI Design'],
    github: 'https://github.com/rioanugerahkk',
    demo: '#',
  },
  {
    title: 'Clash Racers',
    category: 'Game Development',
    image: '/images/projects/clash-racers.png',
    badgeColor: 'bg-orange-600',
    floatingColor: 'bg-orange-100',
    floatingIcon: Smartphone,
    description: 'A 3D racing game developed with Unity featuring AI opponents, immersive gameplay, and optimized game mechanics.',
    technologies: ['Unity', 'C#', '3D', 'Game Development'],
    github: 'https://github.com/rioanugerahkk',
    demo: '#',
  },
];

const statistics = [
  {
    icon: Code2,
    value: '10+',
    title: 'PROJECTS',
    subtitle: 'Completed',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Rocket,
    value: '5+',
    title: 'TECHNOLOGIES',
    subtitle: 'Used',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    icon: Star,
    value: '1K+',
    title: 'HOURS',
    subtitle: 'Of Building',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Users,
    value: '100%',
    title: 'DEDICATION',
    subtitle: 'To Quality',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-white py-32 flex flex-col items-center justify-center">
      {/* ================================================= */}
      {/* Background Decorative Elements */}
      {/* ================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow Background */}
        <div className="absolute left-1/2 top-16 h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[180px]" />

        {/* Grid Background Patterns */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(#2563eb 1px, transparent 1px),
              linear-gradient(90deg,#2563eb 1px, transparent 1px)
            `,
            backgroundSize: '72px 72px',
          }}
        />

        {/* Left Dots Decoration (Hidden on small screens for center balance) */}
        <div className="absolute left-16 top-44 hidden xl:grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="h-2.5 w-2.5 rounded-full bg-blue-200" />
          ))}
        </div>

        {/* Right Dots Decoration (Hidden on small screens for center balance) */}
        <div className="absolute right-16 top-44 hidden xl:grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="h-2.5 w-2.5 rounded-full bg-blue-200" />
          ))}
        </div>

        {/* Ambient Blurred Circles */}
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-blue-100/50 blur-2xl" />
        <div className="absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-purple-100/50 blur-2xl" />
      </div>

      {/* ================================================= */}
      {/* Main Container Wrapper */}
      {/* ================================================= */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full flex flex-col items-center justify-center">
        {/* Header Section */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center flex flex-col items-center justify-center">
            <p className="text-sm font-bold uppercase tracking-[6px] text-blue-600">PROJECTS</p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight text-slate-900">
              Featured <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 bg-clip-text text-transparent">Projects</span>
            </h2>

            <div className="mx-auto mt-7 flex items-center justify-center gap-3">
              <div className="h-1 w-16 rounded-full bg-blue-600" />
              <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-600">A collection of projects demonstrating my experience in software engineering, artificial intelligence, and full stack web development.</p>
          </div>
        </FadeUp>

        {/* Filter Navigation Buttons */}
        {/* <FadeUp delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            {filters.map((filter, index) => {
              const Icon = filter.icon;

              return (
                <button
                  key={index}
                  className="
  group
  flex
  items-center
  gap-3
  rounded-full
  border
  border-slate-200
  bg-white
  px-8
  py-4
  text-[15px]
  font-semibold
  text-slate-700
  transition-all
  duration-300
  hover:border-blue-200
  hover:bg-blue-50
  hover:text-blue-600
"
                >
                  <Icon size={18} />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </FadeUp> */}

        {/* Project Card Responsive Grid System */}
        <div className="mt-16 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-2 w-full justify-center max-w-5xl">
          {projects.map((project, index) => {
            const FloatingIcon = project.floatingIcon;

            return (
              <FadeUp key={index} delay={index * 0.1}>
                <article
                  className="
                    group
                    flex
                    flex-col
                    h-full
                    overflow-hidden
                    rounded-[32px]
                    border
                    border-slate-200
                    bg-white
                    shadow-[0_20px_60px_rgba(30,64,175,.08)]
                    transition-all
                    duration-500
                    hover:-translate-y-3
                    hover:shadow-[0_35px_90px_rgba(37,99,235,.18)]
                    w-full
                  "
                >
                  {/* Card Media Image Thumbnail */}
                  <div className="relative h-[250px] w-full overflow-hidden shrink-0">
                    <Image src={project.image} alt={project.title} fill sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />

                    {/* Contrast Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                    {/* Category Tag Badge */}
                    <div className="absolute left-5 top-5">
                      <span className={`${project.badgeColor} rounded-full px-4 py-2 text-xs font-bold tracking-wide text-white`}>{project.category}</span>
                    </div>

                    {/* Floating Tech Category Icon Bubble */}
                    <div className="absolute -bottom-7 right-6 z-10">
                      <div className={`${project.floatingColor} flex h-14 w-14 items-center justify-center rounded-full border-4 border-white shadow-xl`}>
                        <FloatingIcon size={26} className="text-blue-600" />
                      </div>
                    </div>
                  </div>

                  {/* Card Main Body Content */}
                  <div className="px-6 pb-7 pt-8 flex flex-col flex-grow">
                    <h3 className="text-2xl md:text-[26px] font-black text-slate-900 tracking-tight">{project.title}</h3>

                    <p className="mt-3 text-sm md:text-base leading-relaxed text-slate-600 flex-grow">{project.description}</p>

                    {/* Technology Stack Tags wrapper */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Card Actions Bottom Nav Links */}
                    <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between w-full">
                      <a href={project.github} className="flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-blue-600" target="_blank" rel="noopener noreferrer">
                        <FaGithub size={17} />
                        GitHub
                      </a>

                      <a href={project.demo} className="flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3">
                        <ExternalLink size={17} />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </article>
              </FadeUp>
            );
          })}
        </div>
        <br />
        {/* Bottom Metrics Statistics Dashboard Grid */}
        <div className="w-full max-w-6xl mt-24">
          <FadeUp delay={0.4}>
            <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_20px_70px_rgba(37,99,235,.08)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className={`
                        group
                        flex
                        items-center
                        gap-6
                        p-8
                        md:p-10
                        transition-all
                        duration-300
                        hover:bg-slate-50/80
                        justify-center sm:justify-start
                        ${index !== statistics.length - 1 ? 'border-b sm:border-b-0 xl:border-r border-slate-200' : ''}
                        ${index === 0 && 'sm:border-b xl:border-b-0 border-slate-200'}
                        ${index === 1 && 'sm:border-b xl:border-b-0 border-slate-200'}
                      `}
                    >
                      {/* Stat Icon Box Bubble wrapper */}
                      <div
                        className={`
                          ${item.bg}
                          flex
                          h-16
                          w-16
                          md:h-20
                          md:w-20
                          items-center
                          justify-center
                          rounded-full
                          transition-all
                          duration-300
                          group-hover:scale-110
                          shrink-0
                        `}
                      >
                        <Icon size={34} className={item.color} />
                      </div>

                      {/* Stat Info Text Nodes */}
                      <div>
                        <h3 className={`text-4xl md:text-5xl font-black ${item.color} leading-none`}>{item.value}</h3>
                        <p className="mt-2 text-sm font-bold tracking-[2px] text-slate-900 uppercase">{item.title}</p>
                        <p className="mt-1 text-xs md:text-sm text-slate-500 font-medium">{item.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
