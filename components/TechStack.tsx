export default function TechStack() {
  const technologies = ['Laravel', 'Spring Boot', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'Python', 'MySQL', 'PostgreSQL', 'Git', 'Docker', 'Tailwind CSS', 'Vue.js', 'Machine Learning', 'Computer Vision', 'Quality Assurance'];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-custom">
        {/* Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <p className="text-blue-600 font-semibold tracking-[0.25em] uppercase">Technology Stack</p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">Technologies I Use</h2>

          <p className="mt-6 max-w-3xl text-lg md:text-xl text-gray-500 leading-relaxed">Building scalable web applications, artificial intelligence solutions, and modern software products.</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech}
              className="
                bg-white
                border
                border-gray-200
                rounded-2xl
                p-8
                flex
                items-center
                justify-center
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <h3 className="text-center font-semibold text-lg text-gray-800">{tech}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
