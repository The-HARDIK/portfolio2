'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { HERO, SITE } from '@/lib/content';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import MagneticButton from '@/components/ui/MagneticButton';

const EmbeddingSpace = dynamic(
  () => import('@/components/3d/EmbeddingSpace'),
  {
    ssr: false,
    loading: () => (
      <div className="stage glass" id="stage" aria-hidden="true">
        <div className="hud tl">
          {HERO.stage.hudLine1}
          <br />
          <b>{HERO.stage.hudLine2}</b>
          <br />
          {HERO.stage.hudLine3}
        </div>
      </div>
    ),
  }
);

export default function HeroSection() {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const roleWordRef = useRef<HTMLSpanElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const [mount3d, setMount3d] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const raf = requestAnimationFrame(() => {
      if (!cancelled) setMount3d(true);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;

    const updateWeights = (mx: number, my: number) => {
      if (window.scrollY > 900) return;
      charRefs.current.forEach((c) => {
        if (!c) return;
        const r = c.getBoundingClientRect();
        const d = Math.hypot(
          mx - (r.left + r.width / 2),
          my - (r.top + r.height / 2)
        );
        const k = Math.max(0, 1 - d / 260);
        c.style.fontVariationSettings = `"wght" ${Math.round(800 - 560 * k)},"wdth" ${Math.round(82 + 18 * k)}`;
      });
    };

    let pending = false;
    let pxx = 0;
    let pyy = 0;

    const onPointerMove = (e: PointerEvent) => {
      pxx = e.clientX;
      pyy = e.clientY;
      if (!pending) {
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          updateWeights(pxx, pyy);
        });
      }
    };

    const onMouseLeave = () => updateWeights(-999, -999);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [finePointer, reducedMotion]);

  useEffect(() => {
    const rw = roleWordRef.current;
    if (reducedMotion || !rw || typeof rw.animate !== 'function') return;

    let ri = 0;
    const id = setInterval(() => {
      ri = (ri + 1) % HERO.roles.length;
      const out = rw.animate(
        [
          { transform: 'translateY(0)', opacity: 1 },
          { transform: 'translateY(-60%)', opacity: 0 },
        ],
        { duration: 260, easing: 'ease-in', fill: 'forwards' }
      );
      out.onfinish = () => {
        rw.textContent = HERO.roles[ri];
        rw.animate(
          [
            { transform: 'translateY(60%)', opacity: 0 },
            { transform: 'translateY(0)', opacity: 1 },
          ],
          {
            duration: 340,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'forwards',
          }
        );
      };
    }, 2400);

    return () => clearInterval(id);
  }, [reducedMotion]);

  let charCursor = 0;

  return (
    <header className="hero wrap" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> {HERO.eyebrow}
          </p>
          <h1 className="name" aria-label={SITE.name}>
            {HERO.nameLines.map((line, li) => (
              <span key={line} className="line" aria-hidden="true">
                {Array.from(line).map((ch, i) => {
                  const idx = charCursor++;
                  return (
                    <span
                      key={`${li}-${i}`}
                      ref={(el) => {
                        charRefs.current[idx] = el;
                      }}
                      className="ch"
                      style={{ '--i': i + li * 3 } as React.CSSProperties}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
          <p className="role">
            <span>{HERO.rolePrefix}</span>
            <span className="role-win">
              <span className="role-word" id="roleWord" ref={roleWordRef}>
                {HERO.roles[0]}
              </span>
            </span>
          </p>
          <p className="lede">{HERO.lede}</p>
          <div className="cta">
            {HERO.ctas.map((cta) => (
              <MagneticButton
                key={cta.label}
                label={cta.label}
                hoverLabel={cta.hoverLabel}
                href={cta.href}
                sectionId={cta.sectionId}
                arrow={cta.arrow}
                primary={cta.primary}
                external={cta.external}
                magnetic
              />
            ))}
          </div>
          <div className="stats">
            {HERO.stats.map((stat) => (
              <div key={stat.label} className="stat glass">
                <b>{stat.value}</b>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        {mount3d ? (
          <EmbeddingSpace />
        ) : (
          <div className="stage glass" id="stage" aria-hidden="true">
            <div className="hud tl">
              {HERO.stage.hudLine1}
              <br />
              <b>{HERO.stage.hudLine2}</b>
              <br />
              {HERO.stage.hudLine3}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
