'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-44 pb-24 md:pt-52 md:pb-32 flex items-center justify-center min-h-screen">
      {/* Ornamen Latar Belakang: Efek Pendaran Cahaya Biru Ultra Lembut di Tengah */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-tr from-blue-50/20 via-indigo-50/10 to-transparent rounded-full blur-[150px] opacity-70 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-8 lg:px-12 relative z-10">
        {/* Grid 12 kolom dengan gap lega untuk sirkulasi ruang premium */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          {/* ================= SEKSI KIRI (KONTEN UTAMA) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col justify-center items-center lg:items-start text-center lg:text-left"
          >
            {/* Status Badge Modern */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50/80 border border-slate-200/60 mb-8 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              <p className="text-xs md:text-sm font-bold text-slate-500 tracking-wider uppercase">Available for Internship & Full-Time</p>
            </div>

            {/* Heading Jumbo Bold */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black leading-[1.12] tracking-tight text-slate-950">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-slate-950 via-blue-600 to-blue-700 bg-clip-text text-transparent">Rio Anugerah</span>
            </h1>

            {/* Deskripsi dengan Jarak yang Nyaman */}
            <p className="mt-8 text-lg md:text-xl leading-relaxed text-slate-500 max-w-2xl font-medium tracking-wide">
              Informatics Student who loves building modern web applications, Artificial Intelligence solutions, and software products with clean architecture and outstanding user experience.
            </p>

            {/* Metadata Info Box - Diperbesar & Berjarak Longgar */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-x-12 gap-y-5 mt-12 border-y border-slate-100 py-6 w-full max-w-2xl text-lg font-bold text-slate-600">
              <div className="flex items-center gap-3">
                <MapPin size={22} className="text-blue-600" />
                <span>Bandung, Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={22} className="text-blue-600" />
                <span>Open to Opportunities</span>
              </div>
            </div>

            {/* Tombol Aksi Premium */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-6 mt-12 w-full">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-300 text-white font-extrabold px-10 py-5 rounded-2xl shadow-xl shadow-blue-600/10 text-lg group"
              >
                <span>View Projects</span>
                <ArrowRight size={22} className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>

              <a
                href="/Rio_Anugerah_Kusbianto_CV.pdf"
                target="_blank"
                className="inline-flex items-center justify-center gap-3 border-2 border-slate-200 hover:border-blue-600 hover:text-blue-600 active:scale-95 transition-all duration-300 text-slate-700 font-extrabold px-10 py-5 rounded-2xl bg-white text-lg"
              >
                <Download size={22} />
                <span>Download CV</span>
              </a>
            </div>

            {/* Statistik Angka Minimalis */}
            <div className="grid grid-cols-3 gap-8 md:gap-14 mt-16 max-w-xl w-full border-t border-slate-100 pt-10">
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">4+</h3>
                <p className="mt-1.5 text-xs sm:text-sm font-bold leading-snug text-slate-400 uppercase tracking-wider">
                  Featured <br /> Projects
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">10+</h3>
                <p className="mt-1.5 text-xs sm:text-sm font-bold leading-snug text-slate-400 uppercase tracking-wider">Technologies</p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">2</h3>
                <p className="mt-1.5 text-xs sm:text-sm font-bold leading-snug text-slate-400 uppercase tracking-wider">
                  Internship <br /> Experiences
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= SEKSI KANAN (FOTO DENGAN HOVER EFFECT) ================= */}
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }} className="lg:col-span-5 flex justify-center items-center relative">
            {/* Ornamen Titik-Titik Teknis Modern di belakang foto */}
            <div className="hidden lg:grid absolute -bottom-6 -left-10 grid-cols-4 gap-3 z-0 opacity-40 pointer-events-none">
              {[...Array(16)].map((_, index) => (
                <div key={index} className="w-2 h-2 rounded-full bg-slate-300" />
              ))}
            </div>

            {/* Aksen Utama: Soft Neon Blue Glow tepat di belakang foto agar menyala estetik */}
            <div className="absolute w-[320px] sm:w-[380px] h-[320px] sm:h-[380px] rounded-full bg-blue-500/20 blur-[80px] opacity-80 pointer-events-none z-0" />

            {/* Container Animasi Terapung Lembut + Efek Hover Interaktif */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative z-10 w-full flex flex-col items-center lg:items-start cursor-pointer group"
            >
              {/* Card Box Frame Minimalis Putih */}
              <div className="relative w-[310px] sm:w-[370px] h-[390px] sm:h-[460px] overflow-hidden rounded-[40px] border border-slate-100 bg-white p-4 shadow-[0_32px_80px_rgba(15,23,42,0.04)] transition-all duration-500 group-hover:shadow-[0_40px_96px_rgba(59,130,246,0.12)] group-hover:border-blue-100">
                {/* Dudukan Gambar Transparan */}
                <div className="relative w-full h-full overflow-hidden rounded-[28px] bg-slate-50 flex items-end justify-center">
                  <Image
                    src="/images/profile/rio-profile.png" // Menggunakan file foto barumu yang sudah bersih & transparan
                    alt="Rio Anugerah"
                    fill
                    sizes="(max-width:768px) 100vw, 370px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                </div>
              </div>

              {/* Tag Detail di Bawah Frame */}
              <div className="mt-6 flex items-center justify-between px-3 w-full max-w-[370px]">
                <div>
                  <h3 className="font-black text-xl text-slate-950 tracking-tight transition-colors duration-300 group-hover:text-blue-600">Rio Anugerah</h3>
                  <p className="text-sm font-bold text-slate-400 mt-0.5">Software Engineer</p>
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 font-bold text-xs uppercase tracking-wide">Active</div>
              </div>
            </motion.div>

            {/* Outline Lingkaran Minimalis di Sisi Kanan Atas */}
            <div className="hidden xl:block absolute -top-10 -right-6 w-28 h-28 rounded-full border-2 border-dashed border-slate-200/70 z-0 pointer-events-none" />
          </motion.div>
        </div>
      </div>

      {/* Pembatas Transisi Halus Ke Seksi Selanjutnya */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50/50 to-transparent pointer-events-none" />
    </section>
  );
}
