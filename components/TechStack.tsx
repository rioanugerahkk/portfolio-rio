'use client';

import { Code2, Database, BrainCircuit, Wrench, Terminal } from 'lucide-react';
import { FaReact, FaLaravel, FaJava, FaPython, FaGitAlt, FaDocker } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiSpringboot, SiMysql, SiPostgresql, SiMongodb, SiOpencv, SiTensorflow, SiPostman } from 'react-icons/si';

import FadeUp from './animations/FadeUp';
import Stagger from './animations/Stagger';
import StaggerItem from './animations/StaggerItem';

interface Technology {
  name: string;
  icon: React.ElementType;
}

interface Category {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
  technologies: Technology[];
}

const techCategories: Category[] = [
  {
    title: 'Frontend Development',
    subtitle: 'Modern UI Development',
    description: 'Building responsive, high-performance, and interactive user interfaces using modern frontend technologies.',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    technologies: [
      { name: 'React', icon: FaReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend & Databases',
    subtitle: 'Server Side Engineering',
    description: 'Developing robust enterprise backend architectures, RESTful APIs, and optimizing relational/NoSQL databases.',
    icon: Database,
    color: 'from-emerald-500 to-green-500',
    technologies: [
      { name: 'Laravel', icon: FaLaravel },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Java', icon: FaJava },
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Artificial Intelligence',
    subtitle: 'Machine Learning & CV',
    description: 'Engineering intelligent solutions, data models, and Computer Vision workflows for smart applications.',
    icon: BrainCircuit,
    color: 'from-violet-500 to-fuchsia-500',
    technologies: [
      { name: 'Python', icon: FaPython },
      { name: 'OpenCV', icon: SiOpencv },
      { name: 'TensorFlow', icon: SiTensorflow },
    ],
  },
  {
    title: 'Tools & Workflow',
    subtitle: 'Productivity Ecosystem',
    description: 'Daily tools, code editors, and environment managers used to write, test, and streamline the development lifecycle.',
    icon: Wrench,
    color: 'from-orange-500 to-red-500',
    technologies: [
      { name: 'VS Code', icon: Terminal }, // AMAN: Menggunakan ikon 'Terminal' dari lucide-react
      { name: 'Git & GitHub', icon: FaGitAlt },
      { name: 'Postman', icon: SiPostman },
      { name: 'Docker', icon: FaDocker },
    ],
  },
];

const statistics = [
  {
    value: '15+',
    label: 'Technologies',
  },
  {
    value: '4',
    label: 'Categories',
  },
  {
    value: '100%',
    label: 'Continuous Learning',
  },
];

export default function TechStack() {
  return (
    <section id="tech" className="relative overflow-hidden bg-white py-32 w-full flex flex-col items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:60px_60px] opacity-40" />
        <div className="absolute left-0 top-24 h-[320px] w-[320px] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-8 w-full flex flex-col items-center justify-center">
        {/* ================= Header ================= */}
        <FadeUp className="w-full flex flex-col items-center justify-center text-center">
          <div className="mx-auto max-w-4xl flex flex-col items-center justify-center text-center">
            <div className="inline-flex items-center justify-center gap-3 rounded-full border border-blue-100 bg-blue-50 px-6 py-3 mx-auto">
              <Code2 size={18} className="text-blue-600" />
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">Tech Stack</span>
            </div>

            <h2 className="mt-8 text-5xl font-black tracking-tight text-slate-900 lg:text-6xl text-center">
              Technologies & <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">Development Tools</span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600 text-center">
              My development ecosystem consists of modern programming languages, frameworks, databases, artificial intelligence technologies, and professional tools that enable me to build scalable, efficient, and high-quality software
              solutions.
            </p>
          </div>
        </FadeUp>

        {/* ================= Statistics (FIXED CENTER) ================= */}
        <FadeUp delay={0.15} className="w-full flex justify-center">
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-5xl mx-auto justify-center items-center">
            {statistics.map((item) => (
              <div key={item.label} className="rounded-[30px] border border-slate-200 bg-white p-8 text-center shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl flex flex-col items-center justify-center">
                <h3 className="text-5xl font-black text-slate-900">{item.value}</h3>
                <p className="mt-3 text-base font-semibold text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </FadeUp>
        <br />
        {/* ================= Categories ================= */}
        <Stagger className="mt-24 grid gap-10 lg:grid-cols-2 w-full justify-center items-stretch">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <StaggerItem key={category.title} className="flex">
                <div className="group relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-9 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl flex flex-col items-center justify-between text-center w-full">
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.04] pointer-events-none`} />

                  {/* Top Header */}
                  <div className="relative flex flex-col items-center justify-center text-center w-full">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${category.color} text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 mx-auto`}>
                      <CategoryIcon size={30} />
                    </div>

                    <h3 className="mt-6 text-3xl font-black text-slate-900">{category.title}</h3>
                    <p className="mt-2 text-base font-semibold text-blue-600">{category.subtitle}</p>

                    <div className="mt-4 inline-block rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-600 mx-auto">{category.technologies.length} Tech</div>
                  </div>

                  {/* Description */}
                  <p className="relative mt-6 text-[17px] leading-8 text-slate-600 text-center max-w-md mx-auto">{category.description}</p>

                  {/* Divider */}
                  <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                  {/* Technologies */}
                  <div className="relative flex flex-wrap items-center justify-center gap-4 w-full mx-auto">
                    {category.technologies.map((tech) => {
                      const TechIcon = tech.icon;

                      return (
                        <div
                          key={tech.name}
                          className="group/tech flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
                        >
                          <TechIcon size={20} className="text-blue-600 transition-transform duration-300 group-hover/tech:rotate-12 group-hover/tech:scale-110" />
                          <span className="text-sm font-semibold text-slate-700">{tech.name}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Coverage */}
                  <div className="relative mt-10 flex flex-col items-center justify-center text-center gap-4 w-full mx-auto">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Technology Coverage</p>
                      <h4 className="mt-1 text-lg font-bold text-slate-900">Modern Development Stack</h4>
                    </div>

                    <div className={`inline-block rounded-full bg-gradient-to-r ${category.color} px-6 py-2.5 text-sm font-bold text-white shadow-lg mx-auto`}>{category.technologies.length} Skills</div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
        <br />
        {/* ================= Bottom CTA ================= */}
        <FadeUp delay={0.2} className="w-full">
          <div className="relative mt-24 overflow-hidden rounded-[36px] border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-10 py-16 shadow-2xl w-full flex flex-col items-center justify-center text-center">
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-[120px] pointer-events-none" />

            <div className="relative flex flex-col items-center justify-center text-center gap-10 w-full">
              {/* Content Center */}
              <div className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
                <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-[0.15em] uppercase text-blue-300 mx-auto">Always Learning</span>

                <h3 className="mt-6 text-4xl font-black leading-tight text-white text-center">
                  Continuously Exploring <br /> New Technologies
                </h3>

                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300 text-center">
                  Technology evolves rapidly, and I enjoy continuously learning modern frameworks, development practices, cloud technologies, artificial intelligence, and software engineering principles to build better digital products.
                </p>
              </div>

              {/* Statistics Center */}
              <div className="flex flex-wrap items-center justify-center gap-6 w-full mx-auto">
                <div className="rounded-3xl bg-white/10 px-10 py-6 text-center backdrop-blur-xl min-w-[160px] flex flex-col items-center justify-center">
                  <h4 className="text-4xl font-black text-white">15+</h4>
                  <p className="mt-2 text-sm font-semibold text-slate-300">Technologies</p>
                </div>

                <div className="rounded-3xl bg-white/10 px-10 py-6 text-center backdrop-blur-xl min-w-[160px] flex flex-col items-center justify-center">
                  <h4 className="text-4xl font-black text-white">4</h4>
                  <p className="mt-2 text-sm font-semibold text-slate-300">Main Areas</p>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
