import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

interface PerspectiveCard3DProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function PerspectiveCard3D({
  children,
  className = '',
  intensity = 8,
}: PerspectiveCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setInteractive(!reduced && !coarse);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive || e.pointerType !== 'mouse' || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const ry = (nx - 0.5) * 2 * intensity;
      const rx = -(ny - 0.5) * 2 * intensity;
      setTilt({ rx, ry, gx: nx * 100, gy: ny * 100, hovered: true });
    },
    [interactive, intensity]
  );

  const handlePointerLeave = useCallback(() => {
    if (!interactive) return;
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovered: false }));
  }, [interactive]);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={
        interactive
          ? {
              transform: tilt.hovered
                ? `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`
                : 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
    >
      {children}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 0.55 : 0,
            background: `radial-gradient(circle 280px at ${tilt.gx}% ${tilt.gy}%, rgba(100, 219, 232, 0.16), transparent 72%)`,
          }}
        />
      )}
    </div>
  );
}
