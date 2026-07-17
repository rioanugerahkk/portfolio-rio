import dynamic from 'next/dynamic';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';

const TechStack = dynamic(() => import('@/components/TechStack'));

const Experience = dynamic(() => import('@/components/Experience'), {
  loading: () => (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-72 animate-pulse rounded-3xl bg-slate-100" />
      </div>
    </section>
  ),
});

const Projects = dynamic(() => import('@/components/Projects'), {
  loading: () => (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-96 animate-pulse rounded-3xl bg-slate-100" />
      </div>
    </section>
  ),
});

const Contact = dynamic(() => import('@/components/Contact'), {
  loading: () => (
    <section className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-80 animate-pulse rounded-3xl bg-slate-100" />
      </div>
    </section>
  ),
});

const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => <footer className="h-44 animate-pulse bg-slate-100" />,
});

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <About />

      <TechStack />

      <Experience />

      <Projects />

      <Contact />

      <Footer />
    </>
  );
}
