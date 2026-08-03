'use client';
import { useEffect, useRef, useState } from 'react';

const projects = [
  {
    title: 'Hackathon Event Platform',
    description:
      'Developed a responsive landing page and registration system for a university-level hackathon. Designed structured forms managing 200+ participant registrations with cross-device compatibility.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    type: 'Frontend Development',
    impact: '200+ Participants',
    color: '#A855F7',
  },
  {
    title: 'IEEE PELS Chapter Website',
    description:
      'Led the development of the chapter web presence to support workshops, guest lectures, and event coordination for VIT Vellore\'s IEEE PELS technical community.',
    tags: ['Web Development', 'UI/UX', 'Leadership'],
    type: 'Web + Management',
    impact: '250+ Members',
    color: '#7C3AED',
  },
  {
    title: 'DSA Problem Solver',
    description:
      'Built a collection of optimized Data Structures and Algorithms solutions in C++ and Java, covering arrays, trees, graphs, and dynamic programming with documented complexity analysis.',
    tags: ['C++', 'Java', 'DSA', 'OOPs'],
    type: 'Core CS',
    impact: '50+ Problems',
    color: '#6d28d9',
  },
];

const timeline = [
  { year: '2022', title: 'Class X', sub: 'SVM Public School — 75%', side: 'left' },
  { year: '2024', title: 'Class XII', sub: 'SVM Public School — 67%', side: 'right' },
  { year: '2024', title: 'B.Tech CSE', sub: 'VIT Vellore — CGPA 7.6', side: 'left' },
  { year: '2024', title: 'IEEE PELS — Vice Chairperson', sub: 'Leading technical workshops & hackathons', side: 'right' },
  { year: '2025', title: 'Hackathon Platform', sub: 'Built registration system for 200+ participants', side: 'left' },
  { year: '2026', title: 'Present', sub: '3rd Year @ VIT · Seeking internships', side: 'right' },
];

const skills = [
  { name: 'C++', level: 80 },
  { name: 'Java', level: 70 },
  { name: 'Python', level: 65 },
  { name: 'HTML/CSS', level: 85 },
  { name: 'JavaScript', level: 72 },
  { name: 'Git/GitHub', level: 75 },
  { name: 'DSA', level: 70 },
  { name: 'OOPs', level: 78 },
];

function SkillBar({ name, level }: { name: string; level: number }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--white)', letterSpacing: '0.1em' }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--purple)' }}>{level}%</span>
      </div>
      <div style={{ height: '4px', background: 'rgba(168,85,247,0.15)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: animated ? `${level}%` : '0%',
          background: 'linear-gradient(90deg, var(--purple-dark), var(--purple))',
          borderRadius: '2px',
          transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: '0 0 8px rgba(168,85,247,0.6)',
        }} />
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{
        position: 'relative',
        zIndex: 10,
        background: 'var(--navy-light)',
        borderTop: '1px solid rgba(168,85,247,0.2)',
        padding: '6rem 0',
        minHeight: '100vh',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 4rem' }}>

        {/* Section header */}
        <div style={{ marginBottom: '4rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.85rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>
            02 / WORK
          </p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: 'var(--white)', lineHeight: 1.1 }}>
            Projects &{' '}
            <span style={{ color: 'var(--purple)', textShadow: '0 0 30px rgba(168,85,247,0.4)' }}>Skills</span>
          </h2>
        </div>

        {/* Projects grid */}
        <div data-card style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {projects.map((p, i) => (
            <div data-card
              key={p.title}
              style={{
                background: 'rgba(10,22,40,0.8)',
                border: '1px solid rgba(168,85,247,0.15)',
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                transition: `all 0.7s ease ${i * 0.15}s`,
                cursor: 'default',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(168,85,247,0.5)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 30px rgba(168,85,247,0.1)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(168,85,247,0.15)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              {/* Top accent line */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${p.color}, transparent)` }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--purple)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  {p.type}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--grey)', background: 'rgba(168,85,247,0.1)', padding: '0.2rem 0.6rem', border: '1px solid rgba(168,85,247,0.2)' }}>
                  {p.impact}
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--white)', marginBottom: '0.8rem' }}>
                {p.title}
              </h3>

              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--grey)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {p.description}
              </p>

              <div data-card style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {p.tags.map((tag) => (
                  <span key={tag} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--purple)', border: '1px solid rgba(168,85,247,0.3)', padding: '0.2rem 0.6rem', letterSpacing: '0.1em' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skills + Timeline row */}
        <div data-animate style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

          {/* Skills */}
          <div data-animate style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.8s ease 0.3s' }}>
            <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.8rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>
              TECHNICAL SKILLS
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--white)', marginBottom: '2rem' }}>
              What I know
            </h3>
            {skills.map((s) => <SkillBar key={s.name} {...s} />)}
          </div>

          {/* Timeline */}
          <div data-animate style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(30px)', transition: 'all 0.8s ease 0.4s' }}>
            <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.8rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>
              MY JOURNEY
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--white)', marginBottom: '2rem' }}>
              Timeline
            </h3>
            <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
              {/* Vertical line */}
              <div style={{ position: 'absolute', left: '0', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(to bottom, var(--purple), transparent)' }} />
              {timeline.map((item, i) => (
                <div key={i} style={{ position: 'relative', paddingLeft: '1.5rem', marginBottom: '1.5rem' }}>
                  {/* Dot */}
                  <div style={{ position: 'absolute', left: '-1.57rem', top: '0.3rem', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--purple)', boxShadow: '0 0 8px var(--purple)' }} />
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--purple)', letterSpacing: '0.2em', marginBottom: '0.2rem' }}>
                    {item.year}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.15rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--grey)' }}>
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership section */}
        <div style={{ marginTop: '5rem', padding: '2.5rem', border: '1px solid rgba(168,85,247,0.2)', background: 'rgba(168,85,247,0.03)', opacity: visible ? 1 : 0, transition: 'all 0.8s ease 0.5s' }}>
          <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.8rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>LEADERSHIP</p>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--white)', marginBottom: '1.5rem' }}>Campus Involvement</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--purple)', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>IEEE PELS CHAPTER · VICE CHAIRPERSON</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--grey)', lineHeight: 1.7 }}>
                Leading and mentoring a core team to organize technical workshops and international guest lectures. Secured corporate sponsorship from CHART for a 250+ participant hackathon.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--purple)', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>BOUNCY CASTLE · IEEE TEMS · POINT OF CONTACT</div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--grey)', lineHeight: 1.7 }}>
                Coordinated a 3-day large-scale event managing logistics, scheduling, and crowd operations. Primary liaison between multiple clubs for smooth execution.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
