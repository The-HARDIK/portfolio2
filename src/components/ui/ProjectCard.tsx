'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { PROJECTS_SECTION, type ProjectItem } from '@/lib/content';
import MagneticButton from '@/components/ui/MagneticButton';

function useCardTilt() {
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const c = cardRef.current;
    const r = c.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
    c.style.setProperty('--px', (px - 0.5).toFixed(3));
    c.style.setProperty('--py', (py - 0.5).toFixed(3));
    c.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg)`;
  };

  const onPointerLeave = () => {
    if (reducedMotion || !cardRef.current) return;
    const c = cardRef.current;
    c.style.transform = '';
    c.style.setProperty('--px', '0');
    c.style.setProperty('--py', '0');
  };

  return { cardRef, onPointerMove, onPointerLeave };
}

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const { cardRef, onPointerMove, onPointerLeave } = useCardTilt();

  return (
    <article
      ref={cardRef}
      className={`card glass${project.wide ? ' wide' : ''}`}
      data-cursor="View"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="shot">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={
            project.wide
              ? '(max-width: 900px) 100vw, 620px'
              : '(max-width: 900px) 100vw, 560px'
          }
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="card-body">
        <div className="tags">
          <span className="chip">{project.category}</span>
          <span className="chip hl">{project.highlight}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
        <div className="links">
          {project.links.map((link) => (
            <MagneticButton
              key={link.label}
              label={link.label}
              hoverLabel={link.hoverLabel}
              href={link.href}
              arrow={link.arrow}
              primary={link.primary}
              external={link.external}
              small
            />
          ))}
        </div>
      </div>
    </article>
  );
}

export function GitHubMoreCard() {
  const { cardRef, onPointerMove, onPointerLeave } = useCardTilt();
  const { moreCard } = PROJECTS_SECTION;

  return (
    <article
      ref={cardRef}
      className="card glass dashed"
      data-cursor={moreCard.cursorLabel}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="tags">
        <span className="chip hl">{moreCard.tag}</span>
      </div>
      <h3>{moreCard.title}</h3>
      <p>{moreCard.description}</p>
      <div className="links">
        <MagneticButton
          label={moreCard.link.label}
          hoverLabel={moreCard.link.hoverLabel}
          href={moreCard.link.href}
          arrow={moreCard.link.arrow}
          external={moreCard.link.external}
          small
          magnetic
        />
      </div>
    </article>
  );
}
