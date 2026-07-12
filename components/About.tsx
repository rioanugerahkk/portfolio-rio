'use client';

import { User, GraduationCap, BookOpen, Star, MapPin, Briefcase, Code2, Brain, Eye, ShieldCheck, PencilRuler, CloudCog, Cpu, Database } from 'lucide-react';
import FadeUp from './animations/FadeUp';
import Image from 'next/image';

const personalInfo = [
  { icon: User, label: 'FULL NAME', value: 'Rio Anugerah Kusbianto' },
  { icon: GraduationCap, label: 'EDUCATION', value: 'ITENAS Bandung' },
  { icon: BookOpen, label: 'DEGREE', value: 'Bachelor of Informatics' },
  { icon: Star, label: 'STATUS', value: 'Final Year Student', highlight: true },
  { icon: MapPin, label: 'LOCATION', value: 'Bandung, Indonesia' },
  { icon: Briefcase, label: 'LOOKING FOR', value: 'Internship & Full-Time', highlight: true },
];

const expertise = [
  { icon: Code2, title: 'Full Stack Web Development' },
  { icon: Brain, title: 'Artificial Intelligence' },
  { icon: Eye, title: 'Computer Vision' },
  { icon: Cpu, title: 'Machine Learning' },
  { icon: ShieldCheck, title: 'Quality Assurance' },
  { icon: CloudCog, title: 'REST API Development' },
  { icon: PencilRuler, title: 'UI / UX Design' },
  { icon: Database, title: 'CI Development' },
];

const stacks = [
  { name: 'Laravel', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/laravel/laravel-original.svg' },
  { name: 'Spring Boot', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/spring/spring-original.svg' },
  { name: 'React', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
  { name: 'Python', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
  { name: 'MySQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
  { name: 'PostgreSQL', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
  { name: 'Git', icon: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#F8FAFC] py-32 flex flex-col items-center justify-center min-h-screen font-sans antialiased">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[1100px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-7xl w-full px-8 flex flex-col items-center z-10">
        {/* HEADER SECTION */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-[2px] w-14 bg-blue-200" />
              <span className="text-xs font-black tracking-[6px] text-blue-600 uppercase">About Me</span>
              <div className="h-[2px] w-14 bg-blue-200" />
            </div>

            <h2 className="text-5xl md:text-6xl font-black leading-[1.15] text-[#0F172A] tracking-tight">
              Passionate About
              <br />
              Building <span className="text-[#3B82F6]">Digital Products</span>
            </h2>

            <div className="mx-auto mt-6 flex items-center justify-center gap-1.5">
              <div className="h-[4px] w-16 bg-[#3B82F6] rounded-full" />
              <div className="w-2 h-2 bg-[#3B82F6] rounded-full" />
            </div>

            <p className="mx-auto mt-8 text-base md:text-lg leading-relaxed text-[#64748B] font-medium max-w-3xl">
              I am an Informatics Student at Institut Teknologi Nasional (ITENAS) Bandung with strong interests in Full Stack Web Development, Artificial Intelligence, Computer Vision, and Quality Assurance. I enjoy learning modern
              technologies and building software that delivers meaningful experiences.
            </p>
          </div>
        </FadeUp>

        {/* ==================================================== */}
        {/* INFO CARDS CONTAINER (STABIL & SEIMBANG) */}
        {/* ==================================================== */}
        <FadeUp delay={0.15}>
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10 w-full max-w-6xl items-stretch">
            {/* PERSONAL INFORMATION CARD */}
            <div className="rounded-[32px] border border-slate-100 bg-white p-8 md:p-10 shadow-[0_15px_50px_rgba(15,23,42,0.015)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_rgba(59,130,246,0.06)] flex flex-col">
              {/* Header Kartu */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#3B82F6] shrink-0 shadow-sm">
                  <User size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#0F172A] tracking-tight">Personal Information</h3>
                  <p className="text-[10px] text-[#94A3B8] font-bold tracking-wide uppercase">Quick overview about me.</p>
                </div>
              </div>

              {/* List Item dengan Padding Vertikal yang Longgar & Konsisten */}
              <div className="flex flex-col flex-1 justify-between divide-y divide-slate-100/70">
                {personalInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="grid grid-cols-[140px_20px_1fr] items-center py-4 first:pt-0 last:pb-0">
                      {/* Label */}
                      <div className="flex items-center gap-2.5 text-[#94A3B8] font-bold tracking-wide text-xs">
                        <Icon size={15} className="text-[#3B82F6]" strokeWidth={2.5} />
                        <span>{item.label}</span>
                      </div>
                      {/* Titik Dua */}
                      <div className="text-slate-300 font-bold text-center text-sm">:</div>
                      {/* Value */}
                      <div className={`text-[14px] font-bold text-[#1E293B] leading-snug ${item.highlight ? 'text-[#3B82F6]' : ''}`}>{item.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CORE EXPERTISE CARD */}
            <div className="rounded-[32px] border border-slate-100 bg-white p-8 md:p-10 shadow-[0_15px_50px_rgba(15,23,42,0.015)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_rgba(59,130,246,0.06)] flex flex-col">
              {/* Header Kartu */}
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#3B82F6] shrink-0 shadow-sm">
                  <Brain size={22} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#0F172A] tracking-tight">Core Expertise</h3>
                  <p className="text-[10px] text-[#94A3B8] font-bold tracking-wide uppercase">Domains I enjoy working with.</p>
                </div>
              </div>

              {/* Grid Item Seimbang Menyesuaikan Layout Kiri */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 flex-1 content-center">
                {expertise.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-3.5 py-2 border-b border-slate-50 sm:border-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EFF6FF] text-[#3B82F6] shrink-0 border border-blue-100/20 shadow-sm">
                        <Icon size={16} strokeWidth={2.5} />
                      </div>
                      <h4 className="text-[13px] font-bold text-[#334155] leading-snug tracking-tight">{item.title}</h4>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeUp>

        {/* BOTTOM CONTENT */}
        <FadeUp delay={0.3}>
          <div className="mt-28 text-center flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A]">
              Always <span className="text-[#3B82F6]">Learning</span>, Always <span className="text-[#3B82F6]">Building</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#64748B] font-medium leading-relaxed">
              I continuously improve my skills by exploring modern technologies, developing personal projects, and contributing to software solutions that create meaningful impact.
            </p>
            <div className="mx-auto mt-5 flex items-center justify-center gap-1">
              <div className="w-12 h-[3.5px] bg-[#3B82F6] rounded-full" />
              <div className="w-2 h-[3.5px] bg-[#3B82F6] rounded-full" />
            </div>
          </div>
        </FadeUp>
        <br />
        {/* TECH STACK BADGES */}
        <FadeUp delay={0.45}>
          <div className="mt-14 flex flex-wrap justify-center gap-4 w-full max-w-5xl">
            {stacks.map((stack) => (
              <div
                key={stack.name}
                className="
                  rounded-2xl
                  border
                  border-slate-100
                  bg-white
                  px-5
                  py-3.5
                  shadow-[0_4px_20px_rgba(15,23,42,0.02)]
                  flex
                  items-center
                  gap-3
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-200
                  hover:shadow-[0_10px_25px_rgba(59,130,246,0.07)]
                  cursor-default
                "
              >
                <Image src={stack.icon} alt={stack.name} width={22} height={22} className="h-[22px] w-[22px] shrink-0 object-contain" unoptimized />
                <span className="text-sm font-black text-[#334155] tracking-wide">{stack.name}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
