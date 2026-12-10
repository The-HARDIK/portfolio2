'use client';

import { useEffect, useState } from 'react';
import { NAV, SITE } from '@/lib/content';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SPY_IDS = ['home', 'work', 'journey', 'leadership', 'contact'] as const;

export default function Nav() {
  const [activeId, setActiveId] = useState<string>('home');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    SPY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });

    return () => spy.disconnect();
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-in glass">
        <a
          className="logo"
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
        >
          {SITE.logo.text}
          <b>{SITE.logo.dot}</b>
        </a>
        {NAV.links.map((item) => {
          const classes = [
            'l',
            item.hideMobile ? 'hide-m' : '',
            item.sectionId && activeId === item.sectionId ? 'on' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <a
              key={item.label}
              className={classes}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={
                item.sectionId
                  ? (e) => scrollTo(e, item.sectionId!)
                  : undefined
              }
            >
              {item.label}
            </a>
          );
        })}
        <button
          className="kbd"
          type="button"
          id="palBtn"
          title={NAV.paletteAriaLabel}
          onClick={() =>
            window.dispatchEvent(new CustomEvent('open-command-palette'))
          }
        >
          <span aria-hidden="true">{NAV.paletteShortcut}</span>{' '}
          <span className="hide-m">{NAV.paletteText}</span>
          <span className="sr-only"> Open command palette</span>
        </button>
      </div>
    </nav>
  );
}
