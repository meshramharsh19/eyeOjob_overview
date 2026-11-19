import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface ScaledCanvasProps {
  /** The width the mockup is designed at. It is scaled down to fit its container. */
  designWidth: number;
  designHeight: number;
  children: ReactNode;
  className?: string;
}

/**
 * Renders product UI at a fixed design size and scales it to fit — the way a
 * real screenshot behaves. The wrapper reserves its aspect ratio up front so
 * there is no layout shift while scaling.
 */
export function ScaledCanvas({ designWidth, designHeight, children, className = '' }: ScaledCanvasProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const apply = () => {
      const scale = o.clientWidth / designWidth;
      i.style.transform = `scale(${scale})`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(o);
    return () => ro.disconnect();
  }, [designWidth]);

  return (
    <div
      ref={outer}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${designWidth} / ${designHeight}` }}
    >
      <div
        ref={inner}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: designWidth, height: designHeight }}
      >
        {children}
      </div>
    </div>
  );
}
