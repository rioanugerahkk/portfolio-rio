import { Download, Mail } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
              <span>👋</span>
              <span className="text-blue-600 font-medium">Open To Internship & Full-Time Opportunities</span>
            </div>

            {/* Heading */}
            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight">
              Rio
              <br />
              <span className="gradient-text">Anugerah</span>
              <br />
              Kusbianto
            </h1>

            {/* Subtitle */}
            <p className="mt-8 text-2xl text-gray-700 font-medium">Full-Stack Developer • Software Engineer</p>

            <p className="mt-2 text-2xl text-gray-700 font-medium">Artificial Intelligence Enthusiast</p>

            {/* Description */}
            <p className="mt-8 text-lg text-gray-500 leading-8 max-w-xl">Final-year Informatics student passionate about software engineering, web development, machine learning, computer vision, and building impactful digital solutions.</p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-5 mt-10">
              <a href="#contact" className="btn-primary flex items-center gap-3">
                <Mail size={20} />
                Contact Me
              </a>

              <a href="/Rio_Anugerah_Kusbianto_CV.pdf" className="btn-secondary flex items-center gap-3">
                <Download size={20} />
                Download CV
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-12 mt-16">
              <div>
                <h3 className="text-4xl font-bold text-blue-600">2+</h3>
                <p className="text-gray-500 mt-2">Internships</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-blue-600">15+</h3>
                <p className="text-gray-500 mt-2">Technologies</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-blue-600">4+</h3>
                <p className="text-gray-500 mt-2">Projects</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Background Glow */}
              <div
                className="
                absolute
                -inset-10
                bg-blue-100
                rounded-full
                blur-3xl
                opacity-70
              "
              />

              {/* Profile Card */}
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-blue-200 blur-3xl opacity-40 scale-110" />

                {/* Photo Container */}
                <div
                  className="
    relative
    w-[380px]
    h-[380px]
    lg:w-[450px]
    lg:h-[450px]
    rounded-full
    overflow-hidden
    border-8
    border-white
    shadow-[0_30px_80px_rgba(0,0,0,0.12)]
    bg-white
  "
                >
                  <Image
                    src="/images/profile/rio-profile.png"
                    alt="Rio Anugerah Kusbianto"
                    fill
                    priority
                    className="
        object-cover
        transition-transform
        duration-500
        hover:scale-105
      "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
