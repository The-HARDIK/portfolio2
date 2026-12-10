'use client';

import { useEffect, useRef } from 'react';

export default function Backdrop() {
  const progBarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let pending = false;

    const update = () => {
      pending = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--sy', String(y));
      if (progBarRef.current) {
        progBarRef.current.style.transform = `scaleY(${max > 0 ? y / max : 0})`;
      }
    };

    const onScroll = () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true">
        <div className="s3" />
        <div className="s1" />
        <div className="s2" />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="prog" id="prog" aria-hidden="true">
        <i ref={progBarRef} />
      </div>
    </>
  );
}
