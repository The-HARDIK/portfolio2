'use client';
import { useEffect, useState } from 'react';

const links = ['Home', 'Projects', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/80 backdrop-blur-md border-b border-purple/10'
          : 'bg-transparent'
      }`}
    >
      <span className="text-lg font-bold tracking-widest" style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)' }}>
        HA<span style={{ color: 'var(--white)' }}>.</span>
      </span>

      <div className="flex gap-8 items-center">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{ fontFamily: 'var(--font-mono)', color: 'var(--grey)' }}
            className="text-sm tracking-widest uppercase hover:text-purple transition-colors duration-300"
          >
            {link}
          </a>
        ))}
        <a
          href="/resume.pdf"
          download
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', borderColor: 'var(--purple)' }}
          className="px-4 py-2 border text-sm tracking-widest hover:bg-purple hover:text-navy transition-all duration-300"
        >
          Resume ↓
        </a>
      </div>
    </nav>
  );
}