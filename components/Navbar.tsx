'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { title: 'About', href: '#about' },
  { title: 'Tech Stack', href: '#techstack' },
  { title: 'Experience', href: '#experience' },
  { title: 'Projects', href: '#projects' },
  { title: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-500
        flex
        justify-center
        ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-slate-200/80 h-20' : 'bg-transparent h-24'}
      `}
    >
      <div
        className="
          max-w-7xl
          w-full
          h-full
          px-8
          lg:px-12
          flex
          items-center
          justify-between
          lg:justify-center
          relative
        "
      >
        {/* LOGO */}
        <div className="lg:absolute lg:left-8 xl:left-12 flex items-center h-full">
          <Link
            href="/"
            className="
              text-3xl
              font-black
              tracking-tight
              text-slate-900
              hover:text-blue-600
              transition-colors
              duration-300
            "
          >
            Rio<span className="text-blue-600">.</span>
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <nav
          className="
            hidden
            lg:flex
            items-center
            justify-center
            gap-10
            h-full
          "
        >
          {navItems.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="
                relative
                flex
                items-center
                h-full
                font-semibold
                text-base
                text-slate-700
                transition-colors
                duration-300
                hover:text-blue-600
                group

                after:absolute
                after:left-0
                after:bottom-[1px]
                after:h-[3px]
                after:w-0
                after:bg-blue-600
                after:transition-all
                after:duration-300
                hover:after:w-full
              "
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* BUTTON CV */}
        <div className="hidden lg:flex lg:absolute lg:right-8 xl:right-12 items-center h-full">
          <a
            href="/Rio_Anugerah_Kusbianto_CV.pdf"
            target="_blank"
            className="
              flex
              items-center
              justify-center
              px-6
              py-2.5
              rounded-xl
              bg-blue-600
              text-white
              font-bold
              text-base
              shadow-md
              shadow-blue-500/10
              transition-all
              duration-300
              hover:bg-blue-700
              hover:-translate-y-0.5
              hover:shadow-lg
              hover:shadow-blue-500/20
              active:scale-95
            "
          >
            Download CV
          </a>
        </div>

        {/* MOBILE TRIGGER BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="
            lg:hidden
            text-slate-700
            p-2
            hover:text-blue-600
            transition-colors
          "
        >
          {isOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* MOBILE MENU INTERAKTIF */}
      {isOpen && (
        <div
          className={`
            absolute
            left-0
            right-0
            bg-white/95
            backdrop-blur-xl
            border-t
            border-slate-200
            shadow-xl
            lg:hidden
            transition-all
            duration-300
            ${scrolled ? 'top-20' : 'top-24'}
          `}
        >
          <nav
            className="
              flex
              flex-col
              items-center
              justify-center
              text-center
              px-8
              py-8
              gap-6
            "
          >
            {navItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="
                  text-slate-800
                  font-bold
                  text-lg
                  hover:text-blue-600
                  transition-colors
                  w-full
                  py-1
                "
              >
                {item.title}
              </a>
            ))}

            <a
              href="/Rio_Anugerah_Kusbianto_CV.pdf"
              onClick={() => setIsOpen(false)}
              className="
                mt-2
                w-full
                max-w-sm
                bg-blue-600
                text-white
                text-center
                rounded-xl
                py-3.5
                font-bold
                text-base
                hover:bg-blue-700
                transition-all
                shadow-md
                shadow-blue-500/20
                active:scale-95
              "
            >
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
