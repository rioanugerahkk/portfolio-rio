import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Front-End Web Developer Intern',
    company: 'UPT TIK ITENAS',
    period: 'Nov 2025 - Jan 2026',
    description: 'Developing a responsive website interface using modern frontend technologies. Performing maintenance, optimizing performance, and collaborating on new feature development.',
    rightIcon: (
      <svg className="w-14 h-14 text-blue-500/80 hidden sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 8l3 3-3 3M14 10h4" />
      </svg>
    ),
  },
  {
    role: 'Web Developer & Quality Assurance Intern',
    company: 'PT Sarana Pactindo',
    period: 'Jan 2021 - Jun 2021',
    description: 'Developing web applications. Performing functional, UI testing, and debugging. Maintaining applications using Git and Postman.',
    rightIcon: (
      <svg className="w-14 h-14 text-blue-500/80 hidden sm:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 3" />
      </svg>
    ),
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-[#fcfcfc] px-6 py-24 md:py-32 flex justify-center items-center overflow-hidden">
      <div className="w-full max-w-4xl flex flex-col items-center justify-center mx-auto">
        {/* HEADER SECTION */}
        <div className="w-full flex flex-col items-center justify-center text-center max-w-3xl mb-24">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-[4px]">EXPERIENCE</p>
          <h2 className="mt-4 text-4xl font-extrabold text-slate-950 md:text-5xl tracking-tight uppercase">Professional Journey</h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl font-medium">My impactful internship experiences in software engineering, web development, and quality assurance.</p>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className="relative w-full max-w-3xl pl-8 sm:pl-12">
          {/* Garis Vertikal Timeline */}
          <div className="absolute left-[23px] sm:left-[31px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-blue-500 via-blue-200 to-transparent" />

          {/* LIST CARD - REVISI: Menggunakan space-y-12 (48px) untuk memberikan gap besar sekitar 50px antar card */}
          <div className="w-full flex flex-col gap-[60px]">
            {experiences.map((exp, index) => (
              <div key={index} className="relative w-full flex items-start">
                {/* Indikator Lingkaran Timeline */}
                <div className="absolute -left-[43px] sm:-left-[51px] top-4 z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_0_20px_5px_rgba(37,99,235,0.25)] transition-transform duration-300 hover:scale-110">
                  <Briefcase size={18} className="sm:w-[20px] sm:h-[20px]" strokeWidth={2.2} />
                </div>

                {/* Balon Card Container */}
                <div className="relative w-full rounded-[24px] border border-blue-100/60 bg-white p-6 md:p-8 shadow-[0_12px_30px_-8px_rgba(37,99,235,0.06)] flex items-center justify-between gap-6 transition-all duration-300 hover:shadow-[0_20px_35px_-5px_rgba(37,99,235,0.12)] hover:-translate-y-1">
                  {/* Efek Sudut Balon Segitiga */}
                  <div className="absolute top-7 -left-[7px] h-3.5 w-3.5 rotate-45 border-b border-l border-blue-100/60 bg-white" />

                  {/* Konten Kiri (Teks) */}
                  <div className="flex-1 pl-5 md:pl-8">
                    <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">{exp.role}</h3>

                    <p className="mt-2 text-sm font-bold text-blue-600 tracking-wide">{exp.company}</p>

                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-400">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>

                    <p className="mt-4 text-[15px] leading-7 text-slate-500">{exp.description}</p>
                  </div>
                  {/* Konten Kanan (Ilustrasi SVG) */}
                  <div className="shrink-0 p-3 bg-slate-50/70 rounded-2xl border border-slate-100/60">{exp.rightIcon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
