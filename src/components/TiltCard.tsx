import { useCallback, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxDeg?: number;
  liftPx?: number;
  restRotateX?: number;
  restRotateY?: number;
  glare?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxDeg = 12,
  liftPx = 8,
  restRotateX = 0,
  restRotateY = 0,
  glare = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const applyRestState = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('is-tilting');
    el.style.transform = `perspective(900px) rotateX(${restRotateX}deg) rotateY(${restRotateY}deg) translate3d(0, 0, 0) scale3d(1, 1, 1)`;
    el.style.boxShadow = '';
    if (glare) {
      el.style.setProperty('--glare-opacity', '0');
    }
  }, [glare, restRotateX, restRotateY]);

  const updateTiltFromPoint = useCallback(
    (clientX: number, clientY: number) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        const nx = px - 0.5;
        const ny = py - 0.5;

        const rotateX = (-ny * maxDeg * 2).toFixed(2);
        const rotateY = (nx * maxDeg * 2).toFixed(2);
        const edgeX = (-nx * 10).toFixed(1);
        const edgeY = Math.max(4, -ny * 8 + 9).toFixed(1);
        const shadowX = (-nx * 28).toFixed(1);
        const shadowY = (-ny * 22 + 28).toFixed(1);

        node.classList.add('is-tilting');
        node.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -${liftPx}px, 20px) scale3d(1.02, 1.02, 1.02)`;
        node.style.boxShadow = `${edgeX}px ${edgeY}px 0 0 var(--ajda-card-edge), ${shadowX}px ${shadowY}px 52px -12px var(--ajda-shadow-tint), 0 14px 28px -8px rgba(28, 28, 25, 0.2)`;

        if (glare) {
          node.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          node.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
          node.style.setProperty('--glare-opacity', '1');
        }
        rafRef.current = null;
      });
    },
    [glare, liftPx, maxDeg],
  );

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      updateTiltFromPoint(event.clientX, event.clientY);
    },
    [updateTiltFromPoint],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      updateTiltFromPoint(event.clientX, event.clientY);
    },
    [updateTiltFromPoint],
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    applyRestState();
  }, [applyRestState]);

  const restStyle = {
    '--rest-rx': `${restRotateX}deg`,
    '--rest-ry': `${restRotateY}deg`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={restStyle}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className={`tilt-3d ${className}`}
    >
      {children}
      {glare && <span aria-hidden="true" className="tilt-glare" />}
    </div>
  );
}
