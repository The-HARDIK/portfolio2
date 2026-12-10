'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COMMAND_PALETTE, SITE, type PaletteItem } from '@/lib/content';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useToast } from '@/components/ui/Toast';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const listRefs = useRef<(HTMLAnchorElement | HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMMAND_PALETTE.items;
    return COMMAND_PALETTE.items.filter((item) =>
      item.title.toLowerCase().includes(q)
    );
  }, [query]);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      lastFocusRef.current?.focus();
    });
  }, []);

  const openPalette = useCallback(() => {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setSelected(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      showToast('Email copied.');
    } catch {
      const mailEl = document.getElementById('mail');
      if (mailEl) {
        const range = document.createRange();
        range.selectNodeContents(mailEl);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
        showToast('Selected. Press Ctrl/⌘ + C.');
      } else {
        showToast(`Email: ${SITE.email}`);
      }
    }
  }, [showToast]);

  const runItem = useCallback(
    (item: PaletteItem) => {
      close();
      if (item.sectionId) {
        document.getElementById(item.sectionId)?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      } else if (item.action === 'copy-email') {
        void copyEmail();
      } else if (item.action === 'sudo-hire') {
        showToast(`[sudo] permission granted. Send the offer to ${SITE.email}`);
      }
    },
    [close, copyEmail, reducedMotion, showToast]
  );

  useEffect(() => {
    const onOpenEvent = () => openPalette();
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) close();
        else openPalette();
        return;
      }
      if (!open) return;

      if (e.key === 'Escape') {
        close();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((prev) => Math.min(filtered.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const el = listRefs.current[selected];
        el?.click();
      }
    };

    window.addEventListener('open-command-palette', onOpenEvent);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('open-command-palette', onOpenEvent);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [close, filtered.length, open, openPalette, selected]);

  return (
    <div
      className="pal"
      id="pal"
      hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        className="pal-box glass"
        role="dialog"
        aria-modal="true"
        aria-label={COMMAND_PALETTE.ariaLabel}
      >
        <input
          ref={inputRef}
          id="palq"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          placeholder={COMMAND_PALETTE.placeholder}
          autoComplete="off"
          aria-label={COMMAND_PALETTE.inputAriaLabel}
        />
        <ul id="pall">
          {filtered.map((item, i) => {
            const cls = `pi${i === selected ? ' sel' : ''}`;
            if (item.href) {
              return (
                <li key={item.title}>
                  <a
                    ref={(el) => {
                      listRefs.current[i] = el;
                    }}
                    className={cls}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => close()}
                    onPointerMove={() => {
                      if (selected !== i) setSelected(i);
                    }}
                  >
                    <span>{item.title}</span>
                    <em>{item.hint}</em>
                  </a>
                </li>
              );
            }

            return (
              <li key={item.title}>
                <button
                  ref={(el) => {
                    listRefs.current[i] = el;
                  }}
                  type="button"
                  className={cls}
                  onClick={() => runItem(item)}
                  onPointerMove={() => {
                    if (selected !== i) setSelected(i);
                  }}
                >
                  <span>{item.title}</span>
                  <em>{item.hint}</em>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="pal-foot">{COMMAND_PALETTE.footer}</p>
      </div>
    </div>
  );
}
