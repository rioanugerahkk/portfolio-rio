import { Mail, Phone, FolderGit2, Globe } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#fcfcfc] border-t border-slate-200/60 relative overflow-hidden flex justify-center items-center">
      {/* Dekorasi Grid Pattern Halus */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto px-6 py-16 relative z-10 flex flex-col items-center justify-center">
        {/* TOP SECTION (KINI 100% CENTER DI SEMUA UKURAN LAYAR) */}
        <div className="w-full flex flex-col items-center justify-center text-center gap-10">
          {/* BRANDING & DESKRIPSI (CENTERED) */}
          <div className="flex flex-col items-center justify-center max-w-md text-center">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                Rio<span className="text-blue-600">.</span>
              </h2>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse mt-1" />
            </div>

            <p className="mt-4 text-sm md:text-base text-slate-500 font-medium leading-relaxed">
              Full-Stack Developer, Machine Learning Enthusiast, and Quality Assurance Engineer passionate about building modern, intelligent software solutions.
            </p>
          </div>

          {/* SOSIAL MEDIA (CENTERED) */}
          <div className="flex flex-wrap justify-center items-center gap-3.5 w-full">
            {/* Mail */}
            <a
              href="mailto:rio.anugrah86@gmail.com"
              className="
                w-12 h-12
                rounded-2xl
                border border-slate-200
                bg-white
                text-slate-700
                flex items-center justify-center
                shadow-sm shadow-slate-100
                transition-all duration-300
                hover:bg-blue-600 hover:border-blue-600 hover:text-white
                hover:-translate-y-1 hover:shadow-md hover:shadow-blue-500/20
              "
              title="Email"
            >
              <Mail size={20} strokeWidth={2} />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/6285724495430"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-12 h-12
                rounded-2xl
                border border-slate-200
                bg-white
                text-slate-700
                flex items-center justify-center
                shadow-sm shadow-slate-100
                transition-all duration-300
                hover:bg-emerald-600 hover:border-emerald-600 hover:text-white
                hover:-translate-y-1 hover:shadow-md hover:shadow-emerald-500/20
              "
              title="WhatsApp"
            >
              <Phone size={20} strokeWidth={2} />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/rioanugerahkk"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-12 h-12
                rounded-2xl
                border border-slate-200
                bg-white
                text-slate-700
                flex items-center justify-center
                shadow-sm shadow-slate-100
                transition-all duration-300
                hover:bg-slate-950 hover:border-slate-950 hover:text-white
                hover:-translate-y-1 hover:shadow-md hover:shadow-black/20
              "
              title="GitHub"
            >
              <FolderGit2 size={20} strokeWidth={2} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/rio-anugerah-kusbianto-639b03291/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                w-12 h-12
                rounded-2xl
                border border-slate-200
                bg-white
                text-slate-700
                flex items-center justify-center
                shadow-sm shadow-slate-100
                transition-all duration-300
                hover:bg-indigo-600 hover:border-indigo-600 hover:text-white
                hover:-translate-y-1 hover:shadow-md hover:shadow-indigo-500/20
              "
              title="LinkedIn"
            >
              <Globe size={20} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* DIVIDER LINE LINEAR */}
        <div className="my-10 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* BOTTOM SECTION (CENTERED) */}
        <div className="flex flex-col items-center justify-center text-center gap-6 w-full">
          {/* Quick Navigational Links (CENTERED) */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs md:text-sm font-bold tracking-wide text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors duration-200 relative group">
              About
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </a>

            <a href="#experience" className="hover:text-blue-600 transition-colors duration-200 relative group">
              Experience
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </a>

            <a href="#projects" className="hover:text-blue-600 transition-colors duration-200 relative group">
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </a>

            <a href="#contact" className="hover:text-blue-600 transition-colors duration-200 relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </a>
          </div>

          {/* Copyrights Text (CENTERED) */}
          <p className="text-slate-400 text-xs md:text-sm font-medium tracking-wide">
            © {year} <span className="text-slate-700 font-semibold">Rio Anugerah Kusbianto</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
