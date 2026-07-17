'use client';

import { useState, useMemo } from 'react';
import { LazyMotion, domAnimation, m } from 'framer-motion';
import { Sparkles, Cpu, Layers, Code2 } from 'lucide-react';

import FadeUp from './animations/FadeUp';
import { TECHNOLOGIES, CATEGORY_TABS, CATEGORIES, CategoryType, TechItem } from '@/data/technologies';

/* ===== TECH CARD ===== */
function TechCard({ tech, index }: { tech: TechItem; index: number }) {
  const Icon = tech.icon;

  return (
    <m.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      whileHover={{ y: -5 }}
      className={`group relative overflow-hidden rounded-2xl border bg-white/90 p-5 shadow-xs transition-all duration-300 hover:shadow-lg ${
        tech.core ? 'border-blue-200/90 bg-gradient-to-br from-white via-blue-50/20 to-white' : 'border-slate-200/80 hover:border-slate-300'
      }`}
    >
      <div className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-300 group-hover:w-full" style={{ backgroundColor: tech.color }} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 p-2.5 text-slate-800 transition-colors duration-300 group-hover:bg-slate-900 group-hover:text-white">
            <Icon size={24} style={{ color: tech.color }} />
          </div>

          <div className="flex flex-col text-left">
            <h3 className="text-base font-bold tracking-tight text-slate-900 truncate">{tech.name}</h3>
            <span className="text-xs font-medium text-slate-500 truncate">{tech.description}</span>
          </div>
        </div>

        {tech.core && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-100 px-2.5 py-1 text-[11px] font-bold text-blue-700">
            <Sparkles size={10} />
            Core
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-400">
        <span>Experience</span>
        <span className="text-slate-600">{tech.experience}</span>
      </div>
    </m.article>
  );
}

/* ===== MAIN COMPONENT ===== */
export default function TechStack() {
  const [activeTab, setActiveTab] = useState<CategoryType>(CATEGORIES.ALL);

  const filteredTech = useMemo(() => {
    if (activeTab === CATEGORIES.ALL) return TECHNOLOGIES;
    return TECHNOLOGIES.filter((t) => t.category === activeTab);
  }, [activeTab]);

  const stats = useMemo(() => {
    return {
      total: TECHNOLOGIES.length,
      core: TECHNOLOGIES.filter((t) => t.core).length,
      categories: CATEGORY_TABS.length - 1,
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <section id="tech-stack" className="scroll-mt-28 relative w-full overflow-hidden bg-slate-50/50 py-24 sm:py-32 flex flex-col items-center justify-center" aria-label="Technology Stack Section">
        <div className="w-full max-w-7xl px-6 lg:px-8 flex flex-col items-center">
          {/* ================= HEADER ================= */}
          <header className="w-full flex flex-col items-center text-center">
            <FadeUp className="w-full flex flex-col items-center text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700 shadow-2xs">
                <Cpu size={14} className="text-blue-600 animate-pulse" />
                <span>Tech Ecosystem</span>
                <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.2 text-[10px] text-white">{stats.total}+</span>
              </div>

              <h2 className="mt-6 max-w-3xl text-center text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight">
                Powering Solutions With <span className="text-blue-600">Modern Tech</span>
              </h2>

              <p className="mt-4 max-w-2xl text-center text-base sm:text-lg leading-relaxed text-slate-600">Ekosistem teknologi modern yang saya gunakan untuk membangun produk digital berkinerja tinggi.</p>

              {/* Stat Badges */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2 shadow-2xs">
                  <Layers size={15} className="text-blue-600" />
                  <span>{stats.total} Total Tech</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2 shadow-2xs">
                  <Sparkles size={15} className="text-amber-500" />
                  <span>{stats.core} Core Skills</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl bg-white border border-slate-200/80 px-3.5 py-2 shadow-2xs">
                  <Code2 size={15} className="text-emerald-600" />
                  <span>{stats.categories} Categories</span>
                </div>
              </div>
            </FadeUp>
          </header>

          {/* ================= FILTER TABS ================= */}
          <FadeUp delay={0.1} className="mt-12 w-full flex justify-center">
            <nav aria-label="Tech Categories" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-sm">
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as CategoryType)}
                    className={`relative rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 active:scale-95 ${isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'}`}
                  >
                    {isActive && (
                      <m.div layoutId="activeCategoryGlow" className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/25" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </FadeUp>

          {/* ================= GRID CARD (GAP DIPERBESAR MENJADI MT-16 SM:MT-24) ================= */}
          <div className="mt-16 sm:mt-24 w-full min-h-[350px]">
            <m.div layout className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTech.map((tech, index) => (
                <TechCard key={tech.id} tech={tech} index={index} />
              ))}
            </m.div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
