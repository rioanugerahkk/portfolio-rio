'use client';

import { BriefcaseBusiness, CalendarDays, MapPin, Building2, Award, Users } from 'lucide-react';

import FadeUp from './animations/FadeUp';
import Stagger from './animations/Stagger';
import StaggerItem from './animations/StaggerItem';

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

// Urutan data dibalik: dimulai dari 2021 baru ke 2025 sesuai request
const experiences: ExperienceItem[] = [
  {
    company: 'PT Sarana Pactindo',
    position: 'Web Developer & Quality Assurance',
    period: 'Jan 2021 - Jun 2021',
    location: 'Bandung, Indonesia',
    type: 'Internship',
    description: 'Participated in software testing activities while contributing to web development projects to ensure application quality and functionality.',
    responsibilities: ['Performed manual software testing.', 'Reported bugs and documented issues.', 'Verified feature implementation.', 'Supported web application development.', 'Collaborated with development team.'],
    technologies: ['PHP', 'Laravel', 'MySQL', 'QA Testing', 'Git'],
  },
  {
    company: 'UPT TIK ITENAS',
    position: 'Frontend Web Developer',
    period: 'Nov 2025 - Jan 2026',
    location: 'Bandung, Indonesia',
    type: 'Internship',
    description: 'Developed and enhanced the official conference website by implementing responsive user interfaces and improving user experience for participants and administrators.',
    responsibilities: [
      'Developed responsive web pages using Laravel Blade.',
      'Collaborated with UI/UX and backend developers.',
      'Optimized website responsiveness.',
      'Implemented participant registration pages.',
      'Maintained clean and reusable frontend code.',
    ],
    technologies: ['Laravel', 'Blade', 'Bootstrap', 'MySQL', 'Git'],
  },
];

const statistics = [
  {
    value: '2+',
    label: 'Professional Experiences',
  },
  {
    value: '20+',
    label: 'Projects',
  },
  {
    value: '100%',
    label: 'Commitment',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-white py-32 w-full flex flex-col items-center">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:60px_60px] opacity-40" />
      </div>

      <div className="mx-auto max-w-5xl px-6 sm:px-8 w-full flex flex-col items-center justify-center">
        {/* ================= Header ================= */}
        <div className="w-full flex justify-center text-center">
          <FadeUp className="w-full flex justify-center">
            <div className="max-w-3xl flex flex-col items-center justify-center text-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-blue-100 bg-blue-50 px-6 py-3">
                <BriefcaseBusiness size={18} className="text-blue-600" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Experience</span>
              </div>

              <h2 className="mt-8 text-4xl sm:text-5xl font-black tracking-tight text-slate-900 lg:text-6xl text-center">
                Professional
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">Journey</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 text-center">
                My professional experiences have strengthened my expertise in software development, frontend engineering, quality assurance, teamwork, and delivering digital solutions through real-world projects.
              </p>
            </div>
          </FadeUp>
        </div>

        {/* ================= Statistics ================= */}
        <div className="w-full mt-16 flex justify-center">
          <FadeUp className="w-full">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-3 w-full">
              {statistics.map((item) => (
                <div key={item.label} className="rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
                  <h3 className="text-4xl sm:text-5xl font-black text-slate-900">{item.value}</h3>
                  <p className="mt-3 text-sm sm:text-base font-semibold text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* ================= Timeline Dengan Garis Vertikal Tengah ================= */}
        <div className="mt-32 w-full flex justify-center relative">
          {/* Garis Vertikal Centered Eksklusif */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-slate-200 to-transparent pointer-events-none z-0" />

          <Stagger className="w-full max-w-3xl space-y-20 flex flex-col items-center relative z-10">
            {experiences.map((experience, index) => (
              <StaggerItem key={experience.company} className="w-full flex flex-col items-center">
                {/* Bulatan Ikon Timeline Tepat di Garis Tengah */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-blue-600 shadow-md mb-6 relative z-20">
                  <BriefcaseBusiness size={18} className="text-white" />
                </div>

                {/* Card Container Utama */}
                <div className="group relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-6 sm:p-10 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl w-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/[0.02] to-indigo-500/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                  {/* ================= Bagian Screenshot image_f68f49.png Dipindah Ke Atas Card ================= */}
                  <div className="relative mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 w-full">
                    <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                        <Users size={22} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">Professional Experience</h4>
                        <p className="text-xs text-slate-500">Building practical skills through collaborative development.</p>
                      </div>
                    </div>
                    <div className="text-center sm:text-right shrink-0">
                      <h3 className="text-4xl font-black text-blue-600">{String(index + 1).padStart(2, '0')}</h3>
                    </div>
                  </div>

                  {/* Top Header Card Content */}
                  <div className="relative flex flex-col items-center text-center w-full">
                    <div className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-xs sm:text-sm font-semibold text-blue-700">{experience.type}</div>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-black text-slate-900 leading-tight">{experience.position}</h3>

                    <div className="mt-3 flex items-center justify-center gap-2">
                      <Building2 size={18} className="text-blue-600" />
                      <span className="text-base sm:text-lg font-bold text-slate-700">{experience.company}</span>
                    </div>

                    {/* Meta: Period & Location */}
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-500">
                      <div className="flex items-center gap-2">
                        <CalendarDays size={16} className="text-slate-400" />
                        <span className="font-medium">{experience.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-slate-400" />
                        <span className="font-medium">{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="relative mt-6 text-center text-sm sm:text-base leading-relaxed text-slate-600">{experience.description}</p>

                  <div className="my-6 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                  {/* Responsibilities */}
                  <div className="relative flex flex-col items-center w-full">
                    <h4 className="flex items-center justify-center gap-2 text-base font-bold text-slate-900">
                      <Award size={18} className="text-blue-600" />
                      Key Responsibilities
                    </h4>

                    <div className="mt-5 grid gap-4 grid-cols-1 sm:grid-cols-2 w-full">
                      {experience.responsibilities.map((item) => (
                        <div key={item} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-md">
                          <div className="h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                          <p className="text-xs sm:text-sm leading-normal text-slate-600">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="relative mt-8 flex flex-col items-center w-full">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Technologies Used</h4>
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {experience.technologies.map((tech) => (
                        <span key={tech} className="rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 transition-all duration-300 hover:-translate-y-0.5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <br />
        {/* ================= Career Journey CTA ================= */}
        <div className="w-full mt-28 flex justify-center">
          <FadeUp className="w-full max-w-3xl">
            <div className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 sm:p-12 shadow-2xl w-full flex flex-col items-center justify-center text-center">
              <div className="relative flex flex-col items-center max-w-xl mx-auto">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300">Career Journey</span>
                <h3 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl">
                  Always Ready For
                  <br />
                  New Challenges
                </h3>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">Every experience has strengthened my technical knowledge, teamwork, communication skills, and problem-solving abilities.</p>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4 w-full">
                <div className="rounded-2xl bg-white/5 border border-white/10 px-6 py-4 text-center min-w-[140px]">
                  <h4 className="text-3xl font-black text-white">2+</h4>
                  <p className="mt-1 text-xs text-slate-400 font-medium">Experiences</p>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 px-6 py-4 text-center min-w-[140px]">
                  <h4 className="text-3xl font-black text-white">20+</h4>
                  <p className="mt-1 text-xs text-slate-400 font-medium">Projects</p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
