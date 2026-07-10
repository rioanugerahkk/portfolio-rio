import { Award, Briefcase, FolderOpen, GraduationCap } from 'lucide-react';

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    lines: ['S1 Informatika', 'ITENAS Bandung'],
  },
  {
    icon: Briefcase,
    title: 'Experience',
    lines: ['2 Internship', 'Web Dev & QA'],
  },
  {
    icon: FolderOpen,
    title: 'Projects',
    lines: ['4+', 'Featured Projects'],
  },
  {
    icon: Award,
    title: 'Certificate',
    lines: ['Frontend', 'Development (Vue.js)'],
  },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-[#fcfcfc] px-6 py-24 md:py-32 flex justify-center items-center">
      <div className="w-full max-w-5xl flex flex-col items-center justify-center mx-auto">
        {/* HEADER SECTION */}
        <div className="w-full flex flex-col items-center justify-center text-center max-w-3xl">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-[3px]">ABOUT ME</p>
          <h2 className="mt-4 text-4xl font-extrabold text-slate-950 md:text-6xl tracking-tight">Get To Know Me</h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-500 max-w-2xl">Passionate about building scalable software, solving real-world problems, and continuously learning modern technologies.</p>
        </div>
        {/* MAIN ABOUT CARD */}
        <div className="mt-14 w-full max-w-4xl rounded-[32px] border border-slate-100 bg-white p-8 md:p-14 shadow-xl shadow-slate-100/50">
          {/* Badge Atas */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center rounded-full bg-blue-50/70 px-4 py-1.5 text-xs font-bold text-blue-600 tracking-wide">Software Engineer • AI Enthusiast</span>
          </div>

          {/* Judul Nama */}
          <h3 className="text-center text-3xl font-bold text-slate-900 md:text-4xl mb-8 tracking-tight">Halo, saya Rio Anugerah Kusbianto 👋</h3>

          {/* Deskripsi Teks Utama */}
          <div className="space-y-5 text-center text-base md:text-lg leading-relaxed text-slate-500 max-w-3xl mx-auto font-normal">
            <p>Saya merupakan mahasiswa tingkat akhir Program Studi Informatika di Institut Teknologi Nasional (ITENAS) Bandung.</p>
            <p>Saya memiliki minat besar pada Software Engineering, Full-Stack Development, Artificial Intelligence, Machine Learning, Computer Vision, dan Quality Assurance.</p>
            <p>
              Selama perkuliahan saya telah mengembangkan berbagai aplikasi menggunakan <span className="text-blue-600 font-semibold">Laravel, Spring Boot, React, Next.js, Python</span>, serta berbagai teknologi modern lainnya.
            </p>
            <p>Saya senang membangun solusi digital yang memberikan dampak nyata, bekerja secara kolaboratif, dan terus mempelajari teknologi baru.</p>
          </div>
        </div>
        <br />
        {/* BOTTOM HIGHLIGHT CARDS */}
        {/* REVISI: Gap ke atas dinaikkan secara masif ke mt-24 agar benar-benar renggang */}
        <div className="mt-24 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl">
          {highlights.map(({ icon: Icon, title, lines }) => (
            <div
              key={title}
              /* REVISI: Menggunakan shadow-md md:shadow-lg dari Slate tipis untuk mempertegas batas card */
              className="w-full rounded-[24px] border border-slate-100/80 bg-white p-6 shadow-md md:shadow-lg shadow-slate-200/60 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:shadow-slate-300/50 hover:-translate-y-1"
            >
              {/* Lingkaran Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50/50 text-blue-600 mb-4">
                <Icon size={24} strokeWidth={2.2} />
              </div>

              {/* Judul Card */}
              <h4 className="text-base font-bold text-slate-900 mb-2 tracking-tight">{title}</h4>

              {/* Detail Teks */}
              <div className="flex flex-col items-center justify-center space-y-1">
                {lines.map((line, idx) => (
                  <p key={line} className={`text-xs md:text-sm leading-normal ${idx === 0 ? 'font-semibold text-slate-700' : 'text-slate-400'}`}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
