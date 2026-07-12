import { Mail, Phone, FolderGit2, Globe, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';

const contacts = [
  {
    icon: Mail,
    title: 'Email',
    subtitle: 'Drop an Email',
    value: 'rio.anugrah86@gmail.com',
    href: 'mailto:rio.anugrah86@gmail.com',
    label: 'Send Email',
    color: 'from-blue-500/20 to-cyan-500/20 text-blue-600 border-blue-100',
    btnColor: 'bg-blue-600 hover:bg-blue-700 text-white',
  },
  {
    icon: Phone,
    title: 'WhatsApp',
    subtitle: 'Instant Message',
    value: '+62 857-2449-5430',
    href: 'https://wa.me/6285724495430',
    label: 'Start Chat',
    color: 'from-emerald-500/20 to-teal-500/20 text-emerald-600 border-emerald-100',
    btnColor: 'bg-emerald-600 hover:bg-emerald-700 text-white',
  },
  {
    icon: FolderGit2,
    title: 'GitHub',
    subtitle: 'Code Portfolios',
    value: 'github.com/rioanugerahkk',
    href: 'https://github.com/rioanugerahkk',
    label: 'Follow Git',
    color: 'from-slate-800/10 to-slate-500/10 text-slate-800 border-slate-200',
    btnColor: 'bg-slate-900 hover:bg-black text-white',
  },
  {
    icon: Globe,
    title: 'LinkedIn',
    subtitle: 'Professional Network',
    value: 'Rio Anugerah Kusbianto',
    href: 'https://www.linkedin.com/in/rio-anugerah-kusbianto-639b03291/',
    label: 'Connect',
    color: 'from-indigo-500/20 to-blue-600/20 text-indigo-600 border-indigo-100',
    btnColor: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="w-full bg-[#fcfcfc] py-24 md:py-32 px-6 flex justify-center items-center overflow-hidden">
      <div className="max-w-5xl w-full mx-auto flex flex-col items-center justify-center">
        {/* HEADER SECTION (ALL CENTERED) */}
        <div className="max-w-3xl w-full flex flex-col items-center justify-center text-center mb-16">
          <div className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-bold text-blue-600 uppercase tracking-[3px] mb-4">Get In Touch</div>
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-950 sm:leading-none">Let&apos;s build something together</h2>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-slate-600 max-w-2xl font-medium">
            I am open to internship opportunities, full-time positions, freelance projects, and collaborations in software engineering, web development, artificial intelligence, and quality assurance.
          </p>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* UTAMA: Kiri Atas - Mini Profile Card */}
          <div className="md:col-span-2 rounded-[32px] border border-slate-100 bg-gradient-to-br from-white via-white to-blue-50/30 p-8 flex flex-col sm:flex-row items-center justify-center text-center sm:text-left gap-6 shadow-md shadow-slate-200/40">
            <div className="relative flex items-center justify-center">
              {/* Avatar Placeholder Ring Glow */}
              <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-md animate-pulse" />
              <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-white flex items-center justify-center text-white font-mono text-3xl font-black shadow-inner z-10 select-none">RA</div>
              <span className="absolute bottom-1 right-1 flex h-4 w-4 z-20">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
              </span>
            </div>

            <div className="flex-1 flex flex-col items-center sm:items-start justify-center">
              <h3 className="text-2xl font-bold text-slate-900">Rio Anugerah Kusbianto</h3>
              <p className="text-sm font-semibold text-blue-600 mt-1 uppercase tracking-wider">Software Engineer & AI Enthusiast</p>
              <div className="flex items-center justify-center gap-2 mt-4 px-4 py-1.5 rounded-xl bg-slate-50 border border-slate-100">
                <MapPin size={15} className="text-blue-500 shrink-0" />
                <span className="text-xs font-bold text-slate-600">Bandung, West Java, Indonesia</span>
              </div>
            </div>
          </div>

          {/* UTAMA: Kanan Atas - Quick Connect Box */}
          <div className="md:col-span-1 rounded-[32px] bg-slate-950 p-8 flex flex-col items-center justify-center text-center text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-150" />
            <MessageCircle size={36} className="text-blue-400 mb-4 animate-bounce" />
            <h4 className="text-lg font-bold tracking-tight">Available For Freelance</h4>
            <p className="text-xs text-slate-400 mt-2 max-w-[200px] leading-relaxed">Let&apos;s build scalable apps and intelligent software solutions together.</p>
          </div>

          {/* CHANNELS GRID */}
          {contacts.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group relative flex flex-col items-center justify-between text-center bg-white border border-slate-100 rounded-[32px] p-8 shadow-md shadow-slate-200/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="w-full flex flex-col items-center justify-center flex-1">
                  {/* Icon Frame */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center border mb-5 shadow-inner transition-transform duration-500 group-hover:rotate-6`}>
                    <Icon size={26} strokeWidth={2.2} />
                  </div>

                  {/* Keterangan */}
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">{item.subtitle}</span>
                  <h4 className="text-lg font-extrabold text-slate-900 mb-2">{item.title}</h4>
                  <p className="text-sm font-medium text-slate-500 max-w-[220px] break-all mb-6 leading-relaxed">{item.value}</p>
                </div>

                {/* Tombol Aksi Center */}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 px-5 rounded-2xl font-bold text-xs ${item.btnColor} tracking-wide inline-flex items-center justify-center gap-1.5 shadow-sm transition-all duration-300 active:scale-95`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
