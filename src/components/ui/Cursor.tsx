'use client';

import { useEffect, useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Cursor() {
  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) {
      document.documentElement.classList.remove('has-cursor');
      return;
    }

    const root = document.documentElement;
    root.classList.add('has-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px,${y}px)`;
      dot.classList.remove('hide');
      ring.classList.remove('hide');
    };

    const onMouseLeave = () => {
      dot.classList.add('hide');
      ring.classList.add('hide');
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const match = target?.closest?.('[data-cursor],a,button,[data-magnetic]');
      ring.classList.remove('hover', 'label');
      if (!match) return;
      const cursorLabel = match.getAttribute('data-cursor');
      if (cursorLabel) {
        label.textContent = cursorLabel;
        ring.classList.add('label');
      } else {
        ring.classList.add('hover');
      }
    };

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('pointerover', onPointerOver);
    rafId = requestAnimationFrame(loop);

    return () => {
      root.classList.remove('has-cursor');
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('pointerover', onPointerOver);
    };
  }, [finePointer, reducedMotion]);

  return (
    <>
      <div className="cur" aria-hidden="true">
        <div className="cur-dot" ref={dotRef} />
      </div>
      <div className="cur" aria-hidden="true">
        <div className="cur-ring" ref={ringRef}>
          <span ref={labelRef} />
        </div>
      </div>
    </>
  );
}
