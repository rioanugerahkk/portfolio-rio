'use client';

import FadeUp from './animations/FadeUp';

import { Building2, ShieldCheck, Monitor, Bug, CalendarDays, MapPin, Briefcase, Code2, Users } from 'lucide-react';

const experiences = [
  {
    badge: 'INTERNSHIP',
    title: 'Front-End Web Developer Intern',
    company: 'UPT TIK ITENAS',
    period: 'Nov 2025 – Jan 2026',
    location: 'Bandung, Indonesia',
    icon: Building2,
    sideIcon: Monitor,
    description: ['Developing responsive website interfaces using modern frontend technologies.', 'Performing maintenance, optimizing performance, and collaborating on new feature development.'],
  },
  {
    badge: 'INTERNSHIP',
    title: 'Web Developer & Quality Assurance Intern',
    company: 'PT Sarana PastiAdo',
    period: 'Jan 2021 – Jun 2021',
    location: 'Bandung, Indonesia',
    icon: ShieldCheck,
    sideIcon: Bug,
    description: ['Developing web applications, performing functional testing, UI testing, and debugging.', 'Maintaining applications using Git and Postman.'],
  },
];

const statistics = [
  {
    icon: Briefcase,
    value: '2',
    title: 'INTERNSHIPS',
    subtitle: 'Professional experiences',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    text: 'text-blue-600',
  },
  {
    icon: CalendarDays,
    value: '9+',
    title: 'MONTHS',
    subtitle: 'Hands-on experience',
    color: 'from-green-500 to-green-600',
    bg: 'bg-green-50',
    text: 'text-green-600',
  },
  {
    icon: Code2,
    value: '100+',
    title: 'FEATURES',
    subtitle: 'Contributed & developed',
    color: 'from-purple-500 to-purple-600',
    bg: 'bg-purple-50',
    text: 'text-purple-600',
  },
  {
    icon: Users,
    value: '2',
    title: 'TEAMS',
    subtitle: 'Collaborated with',
    color: 'from-orange-500 to-orange-600',
    bg: 'bg-orange-50',
    text: 'text-orange-600',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-screen w-full overflow-hidden py-32 bg-white flex flex-col items-center justify-center">
      {/* ================================================= */}
      {/* Background */}
      {/* ================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glow */}
        <div className="absolute left-1/2 top-24 h-[850px] w-[850px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[170px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(#2563eb 1px, transparent 1px),
              linear-gradient(90deg,#2563eb 1px, transparent 1px)
            `,
            backgroundSize: '70px 70px',
          }}
        />

        {/* Left dots */}
        <div className="absolute left-20 top-52 hidden xl:grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, index) => (
            <div key={index} className="h-2.5 w-2.5 rounded-full bg-blue-200" />
          ))}
        </div>

        {/* Right dots */}
        <div className="absolute right-20 top-52 hidden xl:grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, index) => (
            <div key={index} className="h-2.5 w-2.5 rounded-full bg-blue-200" />
          ))}
        </div>

        {/* Decorative Circle */}
        <div className="absolute -right-12 top-1/2 h-36 w-36 rounded-full bg-gradient-to-br from-blue-100 to-transparent blur-sm" />
      </div>

      {/* ================================================= */}
      {/* Content */}
      {/* ================================================= */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 w-full flex flex-col items-center">
        {/* Header */}
        <FadeUp>
          <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
            <p className="text-sm font-bold uppercase tracking-[6px] text-blue-600">EXPERIENCE</p>

            <h2 className="mt-6 text-4xl md:text-6xl font-black leading-tight text-slate-900">
              Professional <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 bg-clip-text text-transparent">Journey</span>
            </h2>

            <div className="mx-auto mt-7 flex items-center justify-center gap-3">
              <div className="h-1 w-16 rounded-full bg-blue-600" />
              <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-600">My impactful internship experiences in software engineering, web development, and quality assurance.</p>
          </div>
        </FadeUp>

        {/* Timeline Container Centered */}
        <div className="relative mt-24 w-full max-w-4xl">
          {/* Vertical Timeline Axis Line */}
          <div className="absolute left-[48px] top-0 hidden h-full w-px bg-gradient-to-b from-blue-200 via-slate-200 to-transparent md:block" />

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const TimelineIcon = item.icon;
              const SideIcon = item.sideIcon;

              return (
                <FadeUp key={index} delay={index * 0.2}>
                  <div className="relative flex flex-col md:flex-row items-start gap-6 md:gap-10">
                    {/* Timeline Icon */}
                    <div className="relative z-20 hidden md:block shrink-0">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-500 shadow-[0_15px_40px_rgba(37,99,235,.35)] text-white">
                        <TimelineIcon size={42} />
                      </div>
                    </div>

                    {/* Card */}
                    <div
                      className="
                        group
                        relative
                        flex-1
                        overflow-hidden
                        rounded-[34px]
                        border
                        border-slate-200
                        bg-white
                        px-16
                        py-10
                        md:p-10
                        shadow-[0_20px_60px_rgba(30,64,175,.08)]
                        transition-all
                        duration-500
                        hover:-translate-y-2
                        hover:shadow-[0_30px_80px_rgba(37,99,235,.15)]
                        w-full
                      "
                    >
                      {/* Glow Overlay interaction */}
                      <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px] opacity-0 transition-all duration-500 group-hover:opacity-100" />

                      {/* Top Floating Side Icon */}
                      <div className="absolute right-6 top-6 md:right-10 md:top-10">
                        <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-3xl border border-blue-100 bg-blue-50">
                          <SideIcon size={32} className="text-blue-600" />
                        </div>
                      </div>

                      {/* Badge Container (Diperbaiki agar sejajar aman dan tidak mepet) */}
                      <div className="flex items-center justify-start">
                        <span className="inline-flex ml-6 items-center justify-center rounded-full bg-blue-100 px-5 py-2 text-xs font-bold tracking-[2px] text-blue-600">{item.badge}</span>
                      </div>

                      {/* Title */}
                      <h3 className="mt-6 pr-16 text-2xl md:text-[34px] font-black leading-tight text-slate-900 tracking-tight">{item.title}</h3>

                      {/* Company */}
                      <p className="mt-2 text-xl md:text-[24px] font-bold text-blue-600">{item.company}</p>

                      {/* Info Metadata items */}
                      <div className="mt-6 flex flex-wrap items-center gap-6 text-sm md:text-base text-slate-500 font-medium">
                        <div className="flex items-center gap-2">
                          <CalendarDays size={18} className="text-blue-600" />
                          {item.period}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={18} className="text-blue-600" />
                          {item.location}
                        </div>
                      </div>

                      {/* Description Bullet Items */}
                      <div className="mt-8 space-y-3">
                        {item.description.map((text, i) => (
                          <div key={i} className="flex items-start gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-blue-500 mt-2 shrink-0" />
                            <p className="text-base md:text-lg leading-relaxed text-slate-600">{text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
        <br />
        {/* ================================================= */}
        {/* Statistics Bar Grid */}
        {/* ================================================= */}
        <div className="w-full max-w-4xl mt-24">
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
                        ${index !== statistics.length - 1 ? 'border-b sm:border-b-0 xl:border-r border-slate-200' : ''}
                        ${index === 0 && 'sm:border-b xl:border-b-0'}
                        ${index === 1 && 'sm:border-b xl:border-b-0'}
                      `}
                    >
                      {/* Stat Icon Circle wrapper */}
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
                        <Icon size={32} className={item.text} />
                      </div>

                      {/* Info Text wrapper */}
                      <div>
                        <h3 className={`text-4xl md:text-5xl font-black ${item.text} leading-none`}>{item.value}</h3>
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
