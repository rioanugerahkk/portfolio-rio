'use client';

import React from 'react';
import { Briefcase, Code2, GraduationCap, MapPin, CheckCircle2, Quote } from 'lucide-react';

const experiences = [
  {
    period: 'Jan 2021 - Jun 2021',
    location: 'Bandung, Indonesia',
    role: 'Web Developer & QA Intern',
    company: 'PT Sarana Pactindo',
    description: 'Worked as a Web Developer and Quality Assurance Intern, contributing to website development, software testing, debugging, and improving application quality while collaborating with the development team.',
    badgeLabel: 'INTERNSHIP',
    badgeStyle: 'bg-blue-100 text-blue-700 border border-blue-200',
    icon: Briefcase,
    technologies: ['Vue.js', 'Vue.x', 'JavaScript', 'Quality Assurance'],
    achievements: ['Developed web application features.', 'Performed manual software testing.', 'Reported and verified software bugs.', 'Collaborated with developers to improve application quality.'],
  },
  {
    period: 'Mar 2022 - Apr 2022',
    location: 'Bandung, Indonesia',
    role: 'Vue.js Web Frontend Development',
    company: 'Candradimuka Jabar Coding Camp',
    description: 'Completed an intensive frontend development training program focused on building modern web applications using Vue.js and JavaScript.',
    badgeLabel: 'PROFESSIONAL TRAINING',
    badgeStyle: 'bg-purple-100 text-purple-700 border border-purple-200',
    icon: Code2,
    technologies: ['Vue.js', 'JavaScript', 'HTML', 'CSS', 'Git'],
    achievements: ['Completed Vue.js Frontend Development Bootcamp.', 'Built responsive user interfaces.', 'Learned component-based architecture.', 'Successfully obtained official certification.'],
  },
  {
    period: 'Nov 2025 - Jan 2026',
    location: 'Bandung, Indonesia',
    role: 'Frontend Web Developer Intern',
    company: 'UPT TIK ITENAS',
    description: 'Developed the FAD ICONFEST conference website during an internship program at UPT TIK ITENAS, implementing responsive interfaces, integrating backend APIs, and delivering production-ready features.',
    badgeLabel: 'INTERNSHIP',
    badgeStyle: 'bg-blue-100 text-blue-700 border border-blue-200',
    icon: GraduationCap,
    technologies: ['Laravel', 'Blade', 'JavaScript', 'Bootstrap', 'MySQL'],
    achievements: ['Developed responsive frontend pages.', 'Integrated frontend with Laravel backend.', 'Optimized website performance.', 'Delivered production-ready features.'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-[#f8fafc] py-20 flex justify-center">
      {/* CONTAINER UTAMA RATA TENGAH */}
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-8">
        {/* --- HEADER (Subtitle diset mx-auto + w-full) --- */}
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-blue-600">CAREER JOURNEY</span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-slate-900 text-center">Experience & Professional Training</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-500 text-center w-full">A timeline of my practical internship experiences and specialized software engineering training.</p>
          <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-blue-600" />
        </div>

        {/* --- TIMELINE LIST --- */}
        <div className="w-full">
          {experiences.map((item, index) => {
            const IconComponent = item.icon;
            const isLast = index === experiences.length - 1;

            return (
              <div key={index} className="w-full flex flex-col md:flex-row items-stretch gap-6 md:gap-8" style={{ marginBottom: isLast ? '0px' : '48px' }}>
                {/* 1. TANGGAL & LOKASI */}
                <div className="md:w-[180px] shrink-0 text-left md:text-right pt-2">
                  <p className="text-sm font-extrabold text-blue-600 leading-tight">{item.period}</p>
                  <p className="mt-1 flex items-center md:justify-end gap-1 text-xs font-semibold text-slate-400">
                    <MapPin size={12} className="shrink-0" />
                    {item.location}
                  </p>
                </div>

                {/* 2. IKON & GARIS VERTIKAL */}
                <div className="relative hidden md:flex flex-col items-center shrink-0">
                  <div className="z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 ring-4 ring-[#f8fafc]">
                    <IconComponent size={20} />
                  </div>

                  {!isLast && <div className="w-[2px] bg-slate-300 grow mt-2" style={{ marginBottom: '-40px' }} />}
                </div>

                {/* 3. KARTU PENGALAMAN */}
                <div className="flex-1 w-full min-w-0">
                  <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/5">
                    <div className="grid gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-7">
                        <span className={`inline-block rounded-md px-3 py-1 text-[11px] font-extrabold tracking-wider ${item.badgeStyle}`}>{item.badgeLabel}</span>

                        <h3 className="mt-3 text-xl sm:text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{item.role}</h3>

                        <p className="mt-1 text-sm font-bold text-blue-600">{item.company}</p>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.description}</p>

                        <div className="mt-6 flex flex-wrap gap-2">
                          {item.technologies.map((tech) => (
                            <span key={tech} className="rounded-lg bg-slate-100 border border-slate-200/60 px-3 py-1 text-xs font-bold text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                        <h4 className="text-xs font-black uppercase tracking-wider text-blue-600">KEY ACHIEVEMENTS</h4>

                        <ul className="mt-4 space-y-3">
                          {item.achievements.map((achieve, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm leading-snug text-slate-600">
                              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-blue-600" />
                              <span>{achieve}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- BOTTOM QUOTE CARD --- */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50/70 p-6 text-center">
          <p className="flex items-center justify-center gap-3 text-sm sm:text-base font-semibold italic text-slate-700">
            <Quote size={20} className="rotate-180 shrink-0 text-blue-600" />
            &quot;Continuous learning and practical experience build the foundation of great engineering.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
