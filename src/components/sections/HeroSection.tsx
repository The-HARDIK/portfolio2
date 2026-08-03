'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const Scene = dynamic(() => import('../3d/Scene'), { ssr: false });

const TITLES = ['CS Engineer', 'IEEE PELS chapter Vice Chairperson', 'Problem Solver', 'Tech Leader'];

export default function HeroSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      setScrollProgress(Math.min(1, scrollY / height));
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const current = TITLES[titleIndex];
    let timeout: NodeJS.Timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIndex((i) => (i + 1) % TITLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIndex]);

  return (
    <section
      ref={sectionRef}
      id="home"
      style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}
    >
      {/* Left Content */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 4rem', width: '50%', minHeight: '100vh' }}>
        
       <div data-hero style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.9rem', letterSpacing: '0.3em', marginBottom: '1rem' }}>
          &lt; Hello World /&gt;
        </div>

        <h1 data-hero style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, lineHeight: 1.1, color: 'var(--white)', margin: 0 }}>
          Hardik
          <br />
          <span style={{ color: 'var(--purple)', textShadow: '0 0 30px rgba(168,85,247,0.5)' }}>
            Agarwal
          </span>
        </h1>

        <div data-hero style={{ marginTop: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--grey)' }}>
          <span style={{ color: 'var(--purple)' }}>{'>'}</span>
          <span style={{ color: 'var(--white)' }}>{displayed}</span>
          <span style={{ color: 'var(--purple)', animation: 'pulse 1s infinite' }}>|</span>
        </div>

        <p data-hero style={{ color: 'var(--grey)', fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px', fontFamily: 'var(--font-display)' }}>
          3rd year CSE student at VIT Vellore. Vice Chairperson of IEEE PELS Chapter.
          Building things at the intersection of code and leadership.
        </p>

        <div data-hero style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <a
            href="#projects"
            style={{ fontFamily: 'var(--font-mono)', background: 'var(--purple)', color: 'var(--navy)', fontWeight: 700, padding: '0.75rem 1.5rem', fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.3s' }}
          >
            View Projects →
          </a>
          <a
            href="/resume.pdf"
            download
            style={{ fontFamily: 'var(--font-mono)', border: '1px solid var(--purple)', color: 'var(--purple)', padding: '0.75rem 1.5rem', fontSize: '0.875rem', letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.3s' }}
          >
            Download CV ↓
          </a>
        </div>

        {/* Stats */}
        <div data-hero style={{ display: 'flex', gap: '2.5rem', marginTop: '3rem' }}>
          {[
            { value: '7.6', label: 'CGPA' },
            // { value: '250+', label: 'Hackathon Participants' },
            { value: '3rd', label: 'Year @ VIT' },
          ].map((stat) => (
            <div key={stat.label}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--purple)' }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--grey)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right 3D Scene */}
      <div style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%' }}>
        <Scene scrollProgress={scrollProgress} />
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--grey)', letterSpacing: '0.3em' }}>
          SCROLL
        </span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--purple), transparent)' }} />
      </div>

    </section>
  );
}
