'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Counter({
  to,
  suffix = '',
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let rafId = 0;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const t0 = performance.now();
          const step = (t: number) => {
            const p = Math.min(1, (t - t0) / 1200);
            const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
            setAnimatedValue(v);
            if (p < 1) rafId = requestAnimationFrame(step);
          };
          rafId = requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [to, reducedMotion]);

  const value = reducedMotion || animatedValue === null ? to : animatedValue;

  return (
    <span ref={ref} className="count">
      {value}
      {suffix}
    </span>
  );
}
