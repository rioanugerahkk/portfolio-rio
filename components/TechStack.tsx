'use client';

import { Code2, BrainCircuit, Database, ShieldCheck, Wrench, MonitorSmartphone } from 'lucide-react';

import { FaReact, FaVuejs, FaLaravel, FaJava, FaPython, FaGitAlt, FaDocker, FaGithub } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiSpringboot, SiMysql, SiPostgresql, SiMongodb, SiOpencv, SiPostman, SiSelenium } from 'react-icons/si';

const techCategories = [
  {
    icon: MonitorSmartphone,
    title: 'Frontend Development',
    label: 'SKILL NODE',
    description: 'Crafting responsive, fast, and modern interfaces with reusable component architecture.',
    technologies: [
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Vue.js', icon: FaVuejs },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    icon: Code2,
    title: 'Backend Engineering',
    label: 'SKILL NODE',
    description: 'Developing scalable REST APIs and secure backend applications using modern frameworks.',
    technologies: [
      { name: 'Laravel', icon: FaLaravel },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'PHP', icon: Code2 },
      { name: 'Java', icon: FaJava },
      { name: 'REST API', icon: Code2 },
    ],
  },
  {
    icon: Database,
    title: 'Database Management',
    label: 'SKILL NODE',
    description: 'Designing efficient database structures with optimized performance and scalability.',
    technologies: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    label: 'SKILL NODE',
    description: 'Creating intelligent software using machine learning and computer vision technologies.',
    technologies: [
      { name: 'Python', icon: FaPython },
      { name: 'Machine Learning', icon: BrainCircuit },
      { name: 'YOLOv5', icon: BrainCircuit },
      { name: 'OpenCV', icon: SiOpencv },
      { name: 'Computer Vision', icon: BrainCircuit },
    ],
  },
  {
    icon: Wrench,
    title: 'DevOps & Tools',
    label: 'SKILL NODE',
    description: 'Managing development workflow, collaboration, deployment, and version control.',
    technologies: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'Docker', icon: FaDocker },
      { name: 'Postman', icon: SiPostman },
      { name: 'VS Code', icon: Code2 },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    label: 'SKILL NODE',
    description: 'Ensuring software quality through testing, debugging, validation, and automation.',
    technologies: [
      { name: 'Manual Testing', icon: ShieldCheck },
      { name: 'API Testing', icon: ShieldCheck },
      { name: 'Debugging', icon: ShieldCheck },
      { name: 'Selenium', icon: SiSelenium },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="techstack" className="relative overflow-hidden bg-white py-32 flex flex-col items-center justify-center min-h-screen w-full font-sans antialiased">
      {/* Background Glow Centered */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[180px]" />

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
      </div>

      {/* Main Content Wrapper Centered */}
      <div className="relative z-10 mx-auto max-w-7xl px-8 w-full flex flex-col items-center">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center flex flex-col items-center">
          <p className="text-sm font-bold uppercase tracking-[7px] text-blue-600">MY TECH STACK</p>

          <h2 className="mt-6 text-5xl md:text-6xl font-black leading-tight text-slate-900 tracking-tight">
            The Technologies Behind
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 bg-clip-text text-transparent">My Digital Solutions</span>
          </h2>

          <div className="mx-auto mt-6 h-1.5 w-28 rounded-full bg-blue-600" />

          <p className="mx-auto mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-slate-600 font-medium">
            A comprehensive collection of technologies, frameworks, programming languages, and development tools that I use to build modern digital products and scalable software.
          </p>
        </div>

        {/* Re-designed Adaptive & Centered Cards Grid */}
        <div className="mt-20 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full justify-center justify-items-center">
          {techCategories.map((category) => {
            const CardIcon = category.icon;

            return (
              <div
                key={category.title}
                className="
                  group
                  relative
                  flex
                  flex-col
                  justify-between
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-slate-200/60
                  bg-white
                  p-8
                  md:p-10
                  w-full
                  max-w-sm
                  sm:max-w-none
                  shadow-[0_20px_60px_rgba(30,64,175,.04)]
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-[0_25px_70px_rgba(37,99,235,.12)]
                "
              >
                {/* Glow Micro-interaction */}
                <div
                  className="
                    absolute
                    -right-24
                    -top-24
                    h-72
                    w-72
                    rounded-full
                    bg-blue-500/10
                    blur-[120px]
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:opacity-100
                  "
                />

                <div>
                  {/* Card Header Area */}
                  <div className="relative flex items-center justify-between mb-8">
                    <div
                      className="
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-blue-50
                        text-blue-600
                        transition-all
                        duration-300
                        group-hover:scale-105
                        group-hover:bg-blue-600
                        group-hover:text-white
                        shadow-inner
                      "
                    >
                      <CardIcon size={28} strokeWidth={2.5} />
                    </div>

                    <span
                      className="
                        rounded-full
                        bg-blue-50/70
                        px-4
                        py-1.5
                        text-[10px]
                        font-black
                        uppercase
                        tracking-[3px]
                        text-blue-600
                      "
                    >
                      {category.label}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight transition-colors group-hover:text-blue-600 duration-300">{category.title}</h3>

                  {/* Description */}
                  <p className="mt-4 text-[14px] leading-relaxed text-slate-500 font-medium">{category.description}</p>
                </div>

                {/* Divider Line */}
                <div className="my-6 h-px w-full bg-gradient-to-r from-slate-100 via-slate-100 to-transparent" />

                {/* Tech Stacks Row Container */}
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {category.technologies.map((tech) => {
                    const TechIcon = tech.icon;

                    return (
                      <div
                        key={tech.name}
                        className="
                          flex
                          items-center
                          gap-2.5
                          rounded-xl
                          border
                          border-slate-100
                          bg-slate-50/50
                          px-4
                          py-2
                          transition-all
                          duration-300
                          hover:border-blue-100
                          hover:bg-blue-50/40
                        "
                      >
                        <TechIcon size={16} className="text-blue-500 shrink-0" />
                        <span className="text-[13px] font-black text-slate-700 tracking-wide">{tech.name}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Slider Line Decoration */}
                <div className="mt-6 pt-2">
                  <div className="h-1 w-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            );
          })}
        </div>
        <br />
        {/* ================================================= */}
        {/* Bottom Statistics Horizontal Bar (Centered Layout) */}
        {/* ================================================= */}
        <div className="mt-28 w-full max-w-6xl">
          <div className="overflow-hidden rounded-[40px] border border-slate-100 bg-white shadow-[0_20px_60px_rgba(37,99,235,.04)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              {/* Stat 1 */}
              <div className="group flex flex-col items-center justify-center p-10 transition-all duration-300 hover:bg-slate-50/50">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white shadow-sm">
                  <Code2 size={36} />
                </div>
                <h3 className="mt-6 text-5xl font-black text-slate-900 tracking-tight">20+</h3>
                <p className="mt-2 text-sm font-black uppercase tracking-widest text-blue-600">Technologies</p>
                <p className="mt-3 text-center text-xs leading-relaxed text-slate-400 font-medium max-w-[200px]">Modern languages, frameworks and development tools.</p>
              </div>

              {/* Stat 2 */}
              <div className="group flex flex-col items-center justify-center p-10 transition-all duration-300 hover:bg-slate-50/50">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-green-600 group-hover:text-white shadow-sm">
                  <Database size={36} />
                </div>
                <h3 className="mt-6 text-5xl font-black text-slate-900 tracking-tight">6</h3>
                <p className="mt-2 text-sm font-black uppercase tracking-widest text-green-600">Core Areas</p>
                <p className="mt-3 text-center text-xs leading-relaxed text-slate-400 font-medium max-w-[200px]">Frontend, Backend, AI, Database, DevOps & QA.</p>
              </div>

              {/* Stat 3 */}
              <div className="group flex flex-col items-center justify-center p-10 transition-all duration-300 hover:bg-slate-50/50">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 text-violet-600 transition-all duration-300 group-hover:scale-105 group-hover:bg-violet-600 group-hover:text-white shadow-sm">
                  <BrainCircuit size={36} />
                </div>
                <h3 className="mt-6 text-5xl font-black text-slate-900 tracking-tight">∞</h3>
                <p className="mt-2 text-sm font-black uppercase tracking-widest text-violet-600">Learning</p>
                <p className="mt-3 text-center text-xs leading-relaxed text-slate-400 font-medium max-w-[200px]">Continuously learning new technologies and best practices.</p>
              </div>

              {/* Stat 4 */}
              <div className="group flex flex-col items-center justify-center p-10 transition-all duration-300 hover:bg-slate-50/50">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-500 transition-all duration-300 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white shadow-sm">
                  <ShieldCheck size={36} />
                </div>
                <h3 className="mt-6 text-5xl font-black text-slate-900 tracking-tight">100%</h3>
                <p className="mt-2 text-sm font-black uppercase tracking-widest text-orange-500">Passion</p>
                <p className="mt-3 text-center text-xs leading-relaxed text-slate-400 font-medium max-w-[200px]">Dedicated to building high-quality digital products.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
