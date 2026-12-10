'use client';

import { useEffect, useRef } from 'react';
import { JOURNEY_SECTION } from '@/lib/content';

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hs = sectionRef.current;
    const track = trackRef.current;
    const jbar = barRef.current;
    if (!hs || !track || !jbar) return;

    let dist = 0;

    const updateJourney = () => {
      const span = hs.offsetHeight - window.innerHeight;
      const p =
        span > 0
          ? Math.min(1, Math.max(0, -hs.getBoundingClientRect().top / span))
          : 0;
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      jbar.style.transform = `scaleX(${p})`;
    };

    const sizeJourney = () => {
      const vw = document.documentElement.clientWidth;
      dist = Math.max(0, track.scrollWidth - vw);
      hs.style.height = `${dist + window.innerHeight}px`;
      updateJourney();
    };

    let pending = false;
    const onScroll = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        updateJourney();
      });
    };

    const onResize = () => {
      sizeJourney();
      updateJourney();
    };

    sizeJourney();
    if (document.fonts?.ready) {
      document.fonts.ready.then(sizeJourney);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', sizeJourney);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', sizeJourney);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="journey"
      id="journey"
      aria-label="Journey"
    >
      <div className="pin">
        <div className="wrap jhead">
          <div>
            <p className="eyebrow">
              <span className="dot" /> {JOURNEY_SECTION.eyebrow}
            </p>
            <h2 style={{ marginTop: 14 }}>{JOURNEY_SECTION.heading}</h2>
          </div>
          <p className="jhint">{JOURNEY_SECTION.hint}</p>
        </div>
        <div className="wrap">
          <div className="jbar">
            <i ref={barRef} id="jbar" />
          </div>
        </div>
        <div className="track" id="track" ref={trackRef}>
          {JOURNEY_SECTION.items.map((item) => (
            <div key={item.year} className={`tl${item.now ? ' now' : ''}`}>
              <div className="yr">{item.year}</div>
              <div className="node" />
              <div className="tcard glass">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <em>{item.note}</em>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
