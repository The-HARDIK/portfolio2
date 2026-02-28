'use client';
import { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async () => {
    setError('');
    if (!form.name.trim()) { setError('Please enter your name.'); return; }
    if (!form.email.trim()) { setError('Please enter your email.'); return; }
    if (!validateEmail(form.email)) { setError('Please enter a valid email address.'); return; }
    if (!form.message.trim()) { setError('Please enter a message.'); return; }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) setSent(true);
      else setError('Something went wrong. Try again.');
    } catch (e) {
      setError('Something went wrong. Try again.');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(10,22,40,0.8)',
    border: '1px solid rgba(168,85,247,0.2)',
    color: 'var(--white)',
    padding: '0.9rem 1.2rem',
    fontFamily: 'var(--font-mono)',
    fontSize: '0.85rem',
    outline: 'none',
    transition: 'border-color 0.3s',
    display: 'block',
  };

  const contacts = [
    { label: 'EMAIL', value: 'hardik.agarwal253@gmail.com', href: 'mailto:hardik.agarwal253@gmail.com' },
    // { label: 'PHONE', value: '+91 99285 86070', href: 'tel:+919928586070' },
    { label: 'LINKEDIN', value: 'linkedin.com/in/hardik-agar', href: 'www.linkedin.com/in/hardik-agar' },
    { label: 'GITHUB', value: 'github.com/The-HARDIK', href: 'https://github.com/The-HARDIK' },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{ position: 'relative', zIndex: 10, background: 'var(--navy)', borderTop: '1px solid rgba(168,85,247,0.15)', padding: '6rem 0', minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 4rem', width: '100%' }}>

        {/* Header */}
        <div style={{ marginBottom: '4rem', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}>
          <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--purple)', fontSize: '0.85rem', letterSpacing: '0.3em', marginBottom: '0.5rem' }}>03 / CONTACT</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: 'var(--white)', lineHeight: 1.1 }}>
            Let&apos;s{' '}
            <span style={{ color: 'var(--purple)', textShadow: '0 0 30px rgba(168,85,247,0.4)' }}>Connect</span>
          </h2>
          <p style={{ fontFamily: 'var(--font-display)', color: 'var(--grey)', fontSize: '1rem', marginTop: '1rem', maxWidth: '500px', lineHeight: 1.7 }}>
            Looking for internship opportunities in software development or management. Open to collaborations, projects, and conversations.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

          {/* Left — contact info */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-30px)', transition: 'all 0.8s ease 0.2s' }}>
            <div style={{ marginBottom: '2.5rem' }}>
              {contacts.map((c, i) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem 0', borderBottom: '1px solid rgba(168,85,247,0.1)', textDecoration: 'none', transition: 'all 0.3s', opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(-20px)', transitionDelay: `${0.3 + i * 0.1}s` }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.paddingLeft = '0.5rem'; (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = 'rgba(168,85,247,0.4)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.paddingLeft = '0'; (e.currentTarget as HTMLAnchorElement).style.borderBottomColor = 'rgba(168,85,247,0.1)'; }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--purple)', letterSpacing: '0.2em' }}>{c.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--white)' }}>{c.value}</span>
                </a>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 2rem', border: '1px solid var(--purple)', color: 'var(--purple)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', transition: 'all 0.3s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'var(--purple)'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--navy)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = 'var(--purple)'; }}
            >
              ↓ Download Resume
            </a>

            <div style={{ marginTop: '2.5rem', padding: '1.5rem', border: '1px solid rgba(168,85,247,0.15)', background: 'rgba(168,85,247,0.03)' }}>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--purple)', letterSpacing: '0.2em', marginBottom: '1rem' }}>ACHIEVEMENTS</p>
              {[
                'Vice Chairperson, IEEE PELS — within first 2 years',
                'Secured corporate sponsorship from CHART',
                'Organized 250+ participant hackathon',
                'Recognized for leadership & organizational excellence',
              ].map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <span style={{ color: 'var(--purple)', marginTop: '2px', flexShrink: 0 }}>▸</span>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', color: 'var(--grey)', lineHeight: 1.6 }}>{a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateX(0)' : 'translateX(30px)', transition: 'all 0.8s ease 0.3s' }}>
            {sent ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', padding: '3rem', border: '1px solid rgba(168,85,247,0.3)', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', color: 'var(--purple)' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--purple)', fontWeight: 700 }}>Message Sent!</h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--grey)' }}>I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--purple)', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>SEND A MESSAGE</p>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--grey)', letterSpacing: '0.15em', display: 'block', marginBottom: '0.4rem' }}>NAME</label>
                  <input type="text"
                    autoComplete="off"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" style={{ ...inputStyle, caretColor: 'var(--purple)' }} onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'var(--purple)'} onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(168,85,247,0.2)'} />
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--grey)', letterSpacing: '0.15em', display: 'block', marginBottom: '0.4rem' }}>EMAIL</label>
                  <input type="email"
                    autoComplete="off"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" style={{ ...inputStyle, caretColor: 'var(--purple)' }} onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'var(--purple)'} onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(168,85,247,0.2)'} />
                </div>
                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--grey)', letterSpacing: '0.15em', display: 'block', marginBottom: '0.4rem' }}>MESSAGE</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="What's on your mind?" rows={6} style={{ ...inputStyle, resize: 'none', caretColor: 'var(--purple)' }} onFocus={e => (e.target as HTMLTextAreaElement).style.borderColor = 'var(--purple)'} onBlur={e => (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(168,85,247,0.2)'} />
                </div>
                {error && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#ff4444', marginTop: '-0.5rem' }}>
                    ⚠ {error}
                  </p>
                )}
                <button
                  onClick={handleSubmit}
                  style={{ background: 'var(--purple)', color: 'var(--navy)', border: 'none', padding: '1rem 2rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 700, cursor: 'pointer', transition: 'all 0.3s', width: '100%' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 25px rgba(168,85,247,0.5)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none'; }}
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: '5rem', paddingTop: '2rem', borderTop: '1px solid rgba(168,85,247,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--grey)' }}>© 2026 Hardik Agarwal</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="https://github.com/The-HARDIK" target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--grey)', textDecoration: 'none', transition: 'color 0.3s', letterSpacing: '0.1em' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--purple)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--grey)'}>GitHub</a>
            <a href="https://www.linkedin.com/in/hardik" target="_blank" rel="noreferrer" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--grey)', textDecoration: 'none', transition: 'color 0.3s', letterSpacing: '0.1em' }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--purple)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--grey)'}>LinkedIn</a>
          </div>
        </div>

      </div>
    </section>
  );
}
