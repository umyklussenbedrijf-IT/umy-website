import { useCallback, useRef, useState } from "react";

type Props = {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
};

export default function BeforeAfter({ before, after, beforeLabel, afterLabel, caption }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <figure className="group m-0">
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="relative aspect-[4/5] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl border border-white/10 bg-ink-card"
      >
        {/* After (full, underneath) */}
        <img
          src={after}
          alt={`${caption}, ${afterLabel}`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold text-ink shadow">
          {afterLabel}
        </span>

        {/* Before (clipped on top) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={before}
            alt={`${caption}, ${beforeLabel}`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white shadow">
            {beforeLabel}
          </span>
        </div>

        {/* Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white/90"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm font-medium text-slate-300">{caption}</figcaption>
    </figure>
  );
}
