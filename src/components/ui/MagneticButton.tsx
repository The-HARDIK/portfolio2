'use client';

import { useRef } from 'react';
import { useFinePointer } from '@/hooks/useFinePointer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface BaseProps {
  label: string;
  hoverLabel: string;
  arrow?: '→' | '↗';
  primary?: boolean;
  small?: boolean;
  magnetic?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

type AnchorProps = BaseProps & {
  href: string;
  external?: boolean;
  sectionId?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ButtonProps = BaseProps & {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};

export type MagneticButtonProps = AnchorProps | ButtonProps;

export default function MagneticButton(props: MagneticButtonProps) {
  const {
    label,
    hoverLabel,
    arrow = '↗',
    primary = false,
    small = false,
    magnetic = false,
    className = '',
    style,
  } = props;

  const finePointer = useFinePointer();
  const reducedMotion = useReducedMotion();
  const elRef = useRef<HTMLElement | null>(null);

  const canMagnet = magnetic && finePointer && !reducedMotion;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canMagnet || !elRef.current) return;
    const r = elRef.current.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.28;
    const dy = (e.clientY - r.top - r.height / 2) * 0.4;
    elRef.current.style.translate = `${dx}px ${dy}px`;
  };

  const onPointerLeave = () => {
    if (!canMagnet || !elRef.current) return;
    elRef.current.style.translate = '0 0';
  };

  const classes = [
    'btn',
    primary ? 'primary' : '',
    small ? 'sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const mergedStyle: React.CSSProperties = {
    ...(canMagnet
      ? {
          transition:
            'translate .35s cubic-bezier(.2,.8,.2,1), color .3s, border-color .3s',
        }
      : undefined),
    ...style,
  };

  const inner = (
    <>
      <span className="roll">
        <span>{label}</span>
        <span aria-hidden="true">{hoverLabel}</span>
      </span>
      <i className="arrow" aria-hidden="true">
        {arrow}
      </i>
    </>
  );

  if (typeof props.href === 'string') {
    const { href, external, sectionId, onClick } = props;
    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      if (sectionId) {
        e.preventDefault();
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      onClick?.(e);
    };

    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        className={classes}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        data-magnetic={magnetic ? '' : undefined}
        style={mergedStyle}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onClick={handleClick}
      >
        {inner}
      </a>
    );
  }

  const { type = 'button', disabled, onClick } = props;
  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      disabled={disabled}
      className={classes}
      data-magnetic={magnetic ? '' : undefined}
      style={mergedStyle}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
    >
      {inner}
    </button>
  );
}
