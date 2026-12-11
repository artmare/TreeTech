'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

export type ShowcaseItem = {
  slug: string;
  tabLabel: string;
  name: string;
  subtitle: string;
  url: string;
  displayUrl: string;
  image: string | null;
  isClient: boolean;
};

const ROTATE_MS = 4500;

/** Browser-window showcase that cycles through references until the visitor picks one. */
export function HeroShowcase({ items }: { items: ShowcaseItem[] }) {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  // Rotate only while the showcase is on screen: no re-renders while the visitor scrolls further down.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible || items.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setFading(true);
      window.setTimeout(() => {
        setCurrent((c) => (c + 1) % items.length);
        setFading(false);
      }, 300);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [auto, visible, items.length]);

  const select = (i: number) => {
    setAuto(false);
    setCurrent(i);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = (current + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  const item = items[current];
  if (!item) return null;
  const external = item.url.startsWith('http');

  return (
    <div className="stage" ref={stageRef}>
      <div className="tabs" role="tablist" aria-label="Unsere Arbeiten" onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.slug}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${it.slug}`}
            aria-selected={i === current}
            aria-controls="showcase-panel"
            tabIndex={i === current ? 0 : -1}
            onClick={() => select(i)}
          >
            {it.tabLabel}
          </button>
        ))}
      </div>
      <div className="browser">
        <div className="bar">
          <i />
          <i />
          <i />
          <div className="url">{item.displayUrl}</div>
        </div>
        <div className={`demo${fading ? ' fading' : ''}`} id="showcase-panel" role="tabpanel" aria-labelledby={`tab-${item.slug}`}>
          {/* All screenshots stay mounted and decoded; switching only toggles opacity (no new decode mid-scroll). */}
          <div className="shot">
            {items.map((it, i) =>
              it.image ? (
                <Image
                  key={it.slug}
                  src={it.image}
                  alt={`Startseite ${it.name}`}
                  title={it.name}
                  aria-hidden={i === current ? undefined : true}
                  width={1280}
                  height={800}
                  sizes="(max-width: 900px) 100vw, 640px"
                  priority={i === 0}
                  className={i === current ? 'on' : undefined}
                />
              ) : null,
            )}
          </div>
          <div className="cap">
            <div>
              <span className={`pill${item.isClient ? ' real' : ''}`}>{item.isClient ? 'Kundenprojekt' : 'Beispiel-Konzept'}</span>
              <b>{item.name}</b>
              <small>{item.subtitle}</small>
            </div>
            <a className="btn or" href={item.url} target="_blank" rel={external ? 'noopener' : undefined}>
              {item.isClient ? 'Live ansehen' : 'Konzept ansehen'}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
