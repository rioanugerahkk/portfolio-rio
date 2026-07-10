'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  {
    name: 'About',
    href: '#about',
  },
  {
    name: 'Experience',
    href: '#experience',
  },
  {
    name: 'Projects',
    href: '#projects',
  },
  {
    name: 'Contact',
    href: '#contact',
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`
          fixed
          top-0
          left-0
          w-full
          z-50
          transition-all
          duration-300
          ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-gray-100' : 'bg-white'}
        `}
      >
        <div className="container-custom">
          <div className="h-20 flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="
                text-3xl
                font-black
                tracking-tight
                text-gray-900
              "
            >
              Rio<span className="text-blue-600">.</span>
            </Link>

            {/* Desktop Menu */}
            <nav className="hidden lg:flex items-center gap-10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="
                    text-gray-600
                    font-medium
                    transition
                    hover:text-blue-600
                  "
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Resume Button */}
            <a
              href="/Rio_Anugerah_Kusbianto_CV.pdf"
              target="_blank"
              className="
                hidden
                lg:flex
                items-center
                px-6
                py-3
                rounded-xl
                bg-blue-600
                text-white
                font-semibold
                shadow-lg
                hover:scale-105
                transition
              "
            >
              Resume
            </a>

            {/* Mobile Button */}
            <button className="lg:hidden" onClick={() => setOpen(!open)}>
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            fixed
            top-20
            left-0
            w-full
            bg-white
            border-t
            border-gray-100
            shadow-lg
            z-40
          "
        >
          <div className="flex flex-col p-6 gap-5">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                  text-gray-700
                  font-medium
                  hover:text-blue-600
                "
              >
                {item.name}
              </a>
            ))}

            <a
              href="/Rio_Anugerah_Kusbianto_CV.pdf"
              className="
                mt-2
                text-center
                bg-blue-600
                text-white
                py-3
                rounded-xl
                font-semibold
              "
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </>
  );
}
