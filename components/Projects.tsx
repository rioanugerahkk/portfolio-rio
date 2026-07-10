import { ExternalLink, FolderGit2 } from 'lucide-react';

const projects = [
  {
    id: '01',
    category: 'FULL-STACK WEB DEVELOPMENT',
    title: 'FastPay',
    description: 'A digital wallet platform featuring authentication, balance management, QRIS/NFC transactions, top-up services, and secure PIN-based authentication.',
    tags: ['Laravel', 'Bootstrap', 'MySQL', 'QRIS', 'NFC'],
    image: '/images/projects/fastpay.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://demo.com',
  },
  {
    id: '02',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'Traffic Analysis',
    description: 'Vehicle detection and effective waiting time estimation using YOLOv5 on Bandung ATCS traffic surveillance videos.',
    tags: ['Python', 'YOLOv5', 'OpenCV', 'Computer Vision'],
    image: '/images/projects/traffic-analysis.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://demo.com',
  },
  {
    id: '03',
    category: 'GAME DEVELOPMENT',
    title: 'Clash Racers',
    description: 'A racing game supporting Virtual Reality devices and Logitech G29 racing wheel integration.',
    tags: ['Unity', 'C#', 'VR', 'Logitech G29'],
    image: '/images/projects/clash-racers.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://demo.com',
  },
  {
    id: '04',
    category: 'MULTIMEDIA',
    title: 'Interactive Multimedia Video',
    description: 'Interactive educational multimedia campaign about preventing online gambling addiction.',
    tags: ['Adobe Premiere', 'Storytelling', 'Educational Media'],
    image: '/images/projects/multimedia-video.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://demo.com',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-[#fcfcfc] px-6 py-24 md:py-32 flex justify-center items-center">
      <div className="max-w-7xl w-full mx-auto flex flex-col items-center justify-center">
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-20 flex flex-col items-center justify-center">
          <p className="text-sm font-bold text-blue-600 uppercase tracking-[4px]">PROJECTS</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-slate-950">Featured Projects</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">A collection of projects demonstrating my experience in software engineering, artificial intelligence, game development, and multimedia.</p>
        </div>

        {/* GRID CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full justify-center">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                group
                overflow-hidden
                rounded-[32px]
                border
                border-slate-100
                bg-white
                shadow-lg
                shadow-slate-200/50
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-2xl
                flex
                flex-col
              "
            >
              {/* IMAGE SECTION */}
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 w-full">
                <div
                  className="
                    w-full
                    h-full
                    bg-cover
                    bg-center
                    transition-transform
                    duration-700
                    group-hover:scale-105
                  "
                  style={{
                    backgroundImage: `url(${project.image})`,
                  }}
                />

                <div className="absolute inset-0 bg-black/5" />

                {/* NUMBER */}
                <span
                  className="
                    absolute
                    top-5
                    left-6
                    text-4xl
                    font-black
                    text-white/40
                    select-none
                  "
                >
                  {project.id}
                </span>

                {/* ACTION BUTTONS */}
                <div className="absolute top-5 right-6 flex gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      p-3
                      rounded-full
                      bg-white
                      shadow-md
                      border
                      border-slate-100
                      text-slate-800
                      transition-all
                      hover:bg-blue-600
                      hover:text-white
                      hover:scale-110
                    "
                  >
                    <FolderGit2 size={18} />
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      p-3
                      rounded-full
                      bg-white
                      shadow-md
                      border
                      border-slate-100
                      text-slate-800
                      transition-all
                      hover:bg-blue-600
                      hover:text-white
                      hover:scale-110
                    "
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              {/* CONTENT SECTION (CENTERED) */}
              <div className="px-6 py-10 md:px-10 flex flex-col items-center justify-center text-center flex-1">
                {/* CATEGORY */}
                <p
                  className="
                    text-sm
                    font-bold
                    text-blue-600
                    uppercase
                    tracking-[4px]
                    mb-4
                  "
                >
                  {project.category}
                </p>

                {/* TITLE */}
                <h3
                  className="
                    text-2xl
                    md:text-3xl
                    font-black
                    text-slate-900
                    leading-tight
                    mb-4
                    transition-colors
                    duration-300
                    group-hover:text-blue-600
                  "
                >
                  {project.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                    max-w-xl
                    text-sm
                    md:text-base
                    leading-relaxed
                    text-slate-600
                    mb-6
                  "
                >
                  {project.description}
                </p>

                {/* TAGS (CENTERED) */}
                <div
                  className="
                    flex
                    flex-wrap
                    justify-center
                    items-center
                    gap-2
                    w-full
                  "
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        px-3.5
                        py-1.5
                        rounded-full
                        border
                        border-slate-200
                        bg-slate-50
                        text-xs
                        font-semibold
                        text-slate-700
                        transition-all
                        duration-300
                        group-hover:bg-blue-50
                        group-hover:border-blue-100
                        group-hover:text-blue-600
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
